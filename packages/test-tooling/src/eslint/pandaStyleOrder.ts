import type { TSESLint, TSESTree } from '@typescript-eslint/utils'
import { ESLintUtils } from '@typescript-eslint/utils'

type Options = []
type MessageIds = 'outOfOrder'

const createRule = ESLintUtils.RuleCreator(
  () => 'https://github.com/msaspence/oi',
)

const propertyOrder = buildPropertyOrder()
const propertyRank = new Map<string, number>()

for (const [index, value] of propertyOrder.entries()) {
  propertyRank.set(value, index)
}

const UNKNOWN_RANK = propertyOrder.length
const NESTED_SELECTOR_RANK = UNKNOWN_RANK + 1

interface PropertyInfo {
  rawName: string
  normalizedName: string
  rank: number
  node: TSESTree.Property
}

export const sortedStylesRule = createRule<Options, MessageIds>({
  name: 'sorted-styles',
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'ensures panda css() calls, cva() styles, and style props follow idiomatic property ordering',
    },
    fixable: 'code',
    schema: [],
    messages: {
      outOfOrder:
        'Property "{{current}}" must come before "{{previous}}" in {{location}}.',
    },
  },
  defaultOptions: [],
  create(context: TSESLint.RuleContext<MessageIds, Options>) {
    const cssIdentifiers = new Set<string>()
    const cvaIdentifiers = new Set<string>()
    const namespaceIdentifiers = new Set<string>()

    function trackStyledSystemImports(node: TSESTree.ImportDeclaration) {
      if (node.source.value !== '@msaspence/styled-system/css') {
        return
      }

      for (const specifier of node.specifiers) {
        if (specifier.type === 'ImportSpecifier') {
          const importedName = getImportSpecifierName(specifier)

          if (importedName === 'css') {
            cssIdentifiers.add(specifier.local.name)
          }
          if (importedName === 'cva') {
            cvaIdentifiers.add(specifier.local.name)
          }
        }

        if (specifier.type === 'ImportNamespaceSpecifier') {
          namespaceIdentifiers.add(specifier.local.name)
        }
      }
    }

    function isCssCall(node: TSESTree.CallExpression) {
      const callee = node.callee

      if (callee.type === 'Identifier') {
        return cssIdentifiers.has(callee.name)
      }

      if (callee.type === 'MemberExpression' && !callee.computed) {
        if (callee.object.type === 'Identifier') {
          if (namespaceIdentifiers.has(callee.object.name)) {
            return (
              callee.property.type === 'Identifier' &&
              callee.property.name === 'css'
            )
          }
        }
      }

      return false
    }

    function isCvaCall(node: TSESTree.CallExpression) {
      const callee = node.callee

      if (callee.type === 'Identifier') {
        return cvaIdentifiers.has(callee.name)
      }

      if (callee.type === 'MemberExpression' && !callee.computed) {
        if (callee.object.type === 'Identifier') {
          if (namespaceIdentifiers.has(callee.object.name)) {
            return (
              callee.property.type === 'Identifier' &&
              callee.property.name === 'cva'
            )
          }
        }
      }

      return false
    }

    function checkCssCall(node: TSESTree.CallExpression) {
      for (const argument of node.arguments) {
        const objectExpression = getObjectExpression(argument)

        if (!objectExpression) {
          continue
        }

        checkObjectExpression(objectExpression, ['css call'])
      }
    }

    function checkCvaCall(node: TSESTree.CallExpression) {
      if (node.arguments.length === 0) {
        return
      }

      const stylesCandidate = getObjectExpression(node.arguments[0])

      if (!stylesCandidate) {
        return
      }

      for (const property of stylesCandidate.properties) {
        if (property.type !== 'Property' || property.kind !== 'init') {
          continue
        }

        const keyName = getPropertyKey(property)

        if (!keyName) {
          continue
        }

        if (keyName === 'base') {
          if (property.parent?.type !== 'ObjectExpression') {
            continue
          }

          const baseObject = getObjectExpression(
            property.value as TSESTree.Expression,
          )

          if (baseObject) {
            checkObjectExpression(baseObject, ['cva base styles'])
          }

          continue
        }

        if (keyName === 'variants') {
          if (property.parent?.type !== 'ObjectExpression') {
            continue
          }

          const variantsObject = getObjectExpression(
            property.value as TSESTree.Expression,
          )

          if (!variantsObject) {
            continue
          }

          for (const variantGroup of variantsObject.properties) {
            if (
              variantGroup.type !== 'Property' ||
              variantGroup.kind !== 'init'
            ) {
              continue
            }

            const variantGroupName = getPropertyKey(variantGroup)

            if (!variantGroupName) {
              continue
            }

            const variantsMap = getObjectExpression(
              variantGroup.value as TSESTree.Expression,
            )

            if (!variantsMap) {
              continue
            }

            for (const variant of variantsMap.properties) {
              if (variant.type !== 'Property' || variant.kind !== 'init') {
                continue
              }

              const variantName = getPropertyKey(variant)

              if (!variantName) {
                continue
              }

              const variantStyles = getObjectExpression(
                variant.value as TSESTree.Expression,
              )

              if (!variantStyles) {
                continue
              }

              checkObjectExpression(variantStyles, [
                'cva variant styles',
                variantGroupName,
                variantName,
              ])
            }
          }
        }
      }
    }

    function checkStyleProp(node: TSESTree.JSXAttribute) {
      if (node.value === null) {
        return
      }

      if (node.value.type !== 'JSXExpressionContainer') {
        return
      }

      if (node.value.expression.type === 'JSXEmptyExpression') {
        return
      }

      const expression = unwrapExpression(node.value.expression)

      if (expression.type !== 'ObjectExpression') {
        return
      }

      checkObjectExpression(expression, ['style prop'])
    }

    function checkObjectExpression(
      node: TSESTree.ObjectExpression,
      pathSegments: string[],
    ) {
      const currentSegment: TSESTree.Property[] = []
      let previousProperty: TSESTree.Property | undefined

      const flushSegment = () => {
        if (currentSegment.length === 0) {
          return
        }

        checkPropertySequence(currentSegment, pathSegments)
        currentSegment.length = 0
      }

      for (const property of node.properties) {
        if (property.type !== 'Property' || property.kind !== 'init') {
          flushSegment()
          previousProperty = undefined
          continue
        }

        if (
          previousProperty &&
          hasBlankLineBetween(previousProperty, property)
        ) {
          flushSegment()
        }

        if (!getPropertyInfo(property)) {
          flushSegment()
          previousProperty = property
          continue
        } else {
          currentSegment.push(property)
        }

        const keyName = getPropertyKey(property)

        const valueExpression = getObjectExpression(
          property.value as TSESTree.Expression,
        )

        if (valueExpression && keyName) {
          checkObjectExpression(valueExpression, pathSegments.concat([keyName]))
        }

        if (property.value.type === 'ArrayExpression' && keyName) {
          for (
            let index = 0;
            index < property.value.elements.length;
            index += 1
          ) {
            const element = property.value.elements[index]

            if (!element) {
              continue
            }

            const nested = getObjectExpression(element)

            if (nested) {
              checkObjectExpression(
                nested,
                pathSegments.concat([`${keyName}[${index}]`]),
              )
            }
          }
        }

        previousProperty = property
      }

      flushSegment()
    }

    function checkPropertySequence(
      properties: TSESTree.Property[],
      pathSegments: string[],
    ) {
      if (properties.length < 2) {
        return
      }

      const infos: PropertyInfo[] = []
      const indexByNode = new Map<TSESTree.Property, number>()

      for (let index = 0; index < properties.length; index += 1) {
        const property = properties[index]

        if (!property) {
          continue
        }
        const info = getPropertyInfo(property)

        if (!info) {
          return
        }

        infos.push(info)
        indexByNode.set(property, index)
      }

      for (let index = 1; index < infos.length; index += 1) {
        const current = infos[index]
        const previous = infos[index - 1]

        if (!current || !previous) {
          continue
        }

        if (isOutOfOrder(current, previous)) {
          reportOutOfOrder(
            context,
            current,
            previous,
            infos,
            properties,
            pathSegments,
            indexByNode,
          )
          break
        }
      }
    }

    function getPropertyInfo(
      property: TSESTree.Property,
    ): PropertyInfo | undefined {
      if (property.computed) {
        return undefined
      }

      const rawName = getPropertyKey(property)

      if (!rawName) {
        return undefined
      }

      const normalizedName = normalizePropertyName(rawName)
      let rank = propertyRank.get(normalizedName) ?? UNKNOWN_RANK

      if (isNestedSelector(rawName)) {
        rank = NESTED_SELECTOR_RANK
      }

      return { rawName, normalizedName, rank, node: property }
    }

    return {
      ImportDeclaration: trackStyledSystemImports,
      CallExpression(node: TSESTree.CallExpression) {
        if (isCssCall(node)) {
          checkCssCall(node)
        }

        if (isCvaCall(node)) {
          checkCvaCall(node)
        }
      },
      JSXAttribute(node: TSESTree.JSXAttribute) {
        if (node.name.type === 'JSXIdentifier' && node.name.name === 'style') {
          checkStyleProp(node)
        }
      },
    }
  },
})

const plugin = { rules: { 'sorted-styles': sortedStylesRule } }

export default plugin

function normalizePropertyName(name: string): string {
  if (name.startsWith('_') || name.startsWith('&') || name.startsWith(':')) {
    return name
  }

  if (name.startsWith('--')) {
    return name
  }

  if (name.startsWith('@')) {
    return name
  }

  const replaced = name.replace(/_/g, '-')

  if (/[A-Z]/.test(replaced)) {
    return replaced.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
  }

  return replaced.toLowerCase()
}

function getObjectExpression(
  value: TSESTree.Expression | TSESTree.SpreadElement | null | undefined,
): TSESTree.ObjectExpression | undefined {
  if (!value) {
    return undefined
  }

  if (value.type === 'SpreadElement') {
    return undefined
  }

  const expression = unwrapExpression(value)

  if (expression.type === 'ObjectExpression') {
    return expression
  }

  return undefined
}

function unwrapExpression(
  expression: TSESTree.Expression,
): TSESTree.Expression {
  let current: TSESTree.Expression = expression

  while (true) {
    if (current.type === 'TSAsExpression') {
      current = current.expression
      continue
    }

    if (current.type === 'TSTypeAssertion') {
      current = current.expression
      continue
    }

    if (current.type === 'TSNonNullExpression') {
      current = current.expression
      continue
    }

    if (current.type === 'TSSatisfiesExpression') {
      current = current.expression
      continue
    }

    if (current.type === 'ChainExpression') {
      current = current.expression
      continue
    }

    break
  }

  return current
}

function getPropertyKey(property: TSESTree.Property): string | undefined {
  if (property.key.type === 'Identifier') {
    return property.key.name
  }

  if (property.key.type === 'Literal') {
    if (typeof property.key.value === 'string') {
      return property.key.value
    }

    return undefined
  }

  if (property.key.type === 'TemplateLiteral') {
    if (property.key.expressions.length === 0) {
      const cooked = property.key.quasis[0]?.value.cooked

      return cooked ?? undefined
    }
  }

  return undefined
}

function isOutOfOrder(current: PropertyInfo, previous: PropertyInfo): boolean {
  if (current.rank !== previous.rank) {
    return current.rank < previous.rank
  }

  return current.normalizedName.localeCompare(previous.normalizedName) < 0
}

function extractSeparatorBetween(
  sourceCode: TSESLint.SourceCode,
  fromNode: TSESTree.Property,
  toNode: TSESTree.Property,
): string {
  let separatorStart = fromNode.range[1]
  let separatorText = ''

  const commaToken = sourceCode.getTokenAfter(fromNode, {
    includeComments: false,
  })

  if (
    commaToken &&
    commaToken.type === 'Punctuator' &&
    commaToken.value === ','
  ) {
    separatorText += sourceCode.getText(commaToken)
    separatorStart = commaToken.range[1]
  }

  separatorText += sourceCode.text.slice(separatorStart, toNode.range[0])

  return separatorText
}

function reportOutOfOrder(
  context: TSESLint.RuleContext<MessageIds, Options>,
  current: PropertyInfo,
  previous: PropertyInfo,
  infos: readonly PropertyInfo[],
  properties: readonly TSESTree.Property[],
  pathSegments: readonly string[],
  indexByNode: ReadonlyMap<TSESTree.Property, number>,
): void {
  const sourceCode = context.getSourceCode()
  const segmentStart = getSegmentStart(properties, sourceCode)
  const segmentEnd = getSegmentEnd(properties, sourceCode)
  const firstPropertyInSegment = properties[0]
  const segmentLeadingText = firstPropertyInSegment
    ? sourceCode.text.slice(segmentStart, firstPropertyInSegment.range[0])
    : ''
  const lastPropertyInSegment = properties[properties.length - 1]
  const trailingAfterSegment = lastPropertyInSegment
    ? sourceCode.text.slice(lastPropertyInSegment.range[1], segmentEnd)
    : ''

  const sortedNodes = infos
    .slice()
    .sort((a, b) => comparePropertyInfos(a, b, indexByNode))
    .map((info) => info.node)

  const originalText = sourceCode.text.slice(segmentStart, segmentEnd)

  let fallbackSeparator: string | null = null

  for (let index = 1; index < properties.length; index += 1) {
    const property = properties[index]
    const previousProperty = properties[index - 1]

    if (!property || !previousProperty) {
      continue
    }

    const separatorText = extractSeparatorBetween(
      sourceCode,
      previousProperty,
      property,
    )

    if (fallbackSeparator === null && separatorText.length > 0) {
      fallbackSeparator = separatorText
    }
  }

  if (fallbackSeparator === null) {
    const indentationMatch = segmentLeadingText.match(/\n([ \t]*)$/u)
    const indentation = indentationMatch ? `\n${indentationMatch[1]}` : ' '
    fallbackSeparator = `,${indentation}`
  }

  let rebuilt = segmentLeadingText

  for (let index = 0; index < sortedNodes.length; index += 1) {
    const sortedNode = sortedNodes[index]

    if (!sortedNode) {
      continue
    }

    const propertyText = sourceCode.getText(sortedNode)

    if (index === 0) {
      rebuilt += propertyText
      continue
    }

    const prevSortedNode = sortedNodes[index - 1]

    if (!prevSortedNode) {
      continue
    }

    const prevOriginalIndex = indexByNode.get(prevSortedNode)
    const currentOriginalIndex = indexByNode.get(sortedNode)

    let separatorText = fallbackSeparator ?? ', '

    if (
      prevOriginalIndex !== undefined &&
      currentOriginalIndex !== undefined &&
      currentOriginalIndex === prevOriginalIndex + 1
    ) {
      const extracted = extractSeparatorBetween(
        sourceCode,
        prevSortedNode,
        sortedNode,
      )

      if (extracted.length > 0) {
        separatorText = extracted
      }
    }

    rebuilt += separatorText + propertyText
  }

  const reorderedWithGap = rebuilt + trailingAfterSegment

  context.report({
    node: current.node.key,
    messageId: 'outOfOrder',
    data: {
      current: current.rawName,
      previous: previous.rawName,
      location: pathSegments.join(' > '),
    },
    fix(fixer: TSESLint.RuleFixer) {
      if (segmentStart >= segmentEnd || reorderedWithGap === originalText) {
        return null
      }

      return fixer.replaceTextRange(
        [segmentStart, segmentEnd],
        reorderedWithGap,
      )
    },
  })
}

function comparePropertyInfos(
  a: PropertyInfo,
  b: PropertyInfo,
  indexByNode: ReadonlyMap<TSESTree.Property, number>,
): number {
  if (a.rank !== b.rank) {
    return a.rank - b.rank
  }

  const nameComparison = a.normalizedName.localeCompare(b.normalizedName)

  if (nameComparison !== 0) {
    return nameComparison
  }

  const indexA = indexByNode.get(a.node) ?? 0
  const indexB = indexByNode.get(b.node) ?? 0

  return indexA - indexB
}

function getSegmentStart(
  properties: readonly TSESTree.Property[],
  sourceCode: TSESLint.SourceCode,
): number {
  const firstProperty = properties[0]

  if (!firstProperty) {
    return 0
  }

  return getChunkStart(firstProperty, sourceCode)
}

function getSegmentEnd(
  properties: readonly TSESTree.Property[],
  sourceCode: TSESLint.SourceCode,
): number {
  const lastProperty = properties[properties.length - 1]

  if (!lastProperty) {
    return 0
  }

  const nextToken = sourceCode.getTokenAfter(lastProperty, {
    includeComments: false,
  })

  if (!nextToken) {
    return lastProperty.range[1]
  }

  if (nextToken.type === 'Punctuator' && nextToken.value === ',') {
    const afterComma = sourceCode.getTokenAfter(nextToken, {
      includeComments: false,
    })

    if (!afterComma) {
      return nextToken.range[1]
    }

    return afterComma.range[0]
  }

  return nextToken.range[0]
}

function getChunkStart(
  property: TSESTree.Property,
  sourceCode: TSESLint.SourceCode,
): number {
  let start = property.range[0]
  let currentStart = start

  let token = sourceCode.getTokenBefore(property, { includeComments: true })

  while (token) {
    const isComment = token.type === 'Block' || token.type === 'Line'

    if (!isComment) {
      break
    }

    const between = sourceCode.text.slice(token.range[1], currentStart)

    if (/^\s*$/u.test(between)) {
      start = token.range[0]
      currentStart = token.range[0]
      token = sourceCode.getTokenBefore(token, { includeComments: true })
      continue
    }

    break
  }

  const text = sourceCode.text

  for (let index = start - 1; index >= 0; index -= 1) {
    const character = text[index]

    if (character === '\n' || character === '\r') {
      start = index + 1
      break
    }

    if (character === ' ' || character === '\t') {
      start = index
      continue
    }

    break
  }

  return start
}

function getImportSpecifierName(
  specifier: TSESTree.ImportSpecifier,
): string | undefined {
  if (specifier.imported.type === 'Identifier') {
    return specifier.imported.name
  }

  if (specifier.imported.type === 'Literal') {
    const { value } = specifier.imported

    if (typeof value === 'string') {
      return value
    }
  }

  return undefined
}

function buildPropertyOrder(): string[] {
  const result: string[] = []

  result.push(...cssModules())
  result.push(...reset())
  result.push(...positioning())
  result.push(...displayAndBoxModel())

  return result.map((name) => normalizePropertyName(name))
}

function isNestedSelector(name: string): boolean {
  const trimmed = name.trim()

  if (trimmed.length === 0) {
    return false
  }

  const first = trimmed[0]

  return (
    first === '_' ||
    first === '&' ||
    first === ':' ||
    first === '@' ||
    first === '['
  )
}

function hasBlankLineBetween(
  previous: TSESTree.Property,
  next: TSESTree.Property,
): boolean {
  const previousEndLine = previous.loc?.end.line
  const nextStartLine = next.loc?.start.line

  if (previousEndLine === undefined || nextStartLine === undefined) {
    return false
  }

  return nextStartLine - previousEndLine >= 2
}

function cssModules(): string[] {
  return ['composes']
}

function reset(): string[] {
  return ['all']
}

function positioning(): string[] {
  return ['position', 'z-index', ...trbl()]
}

function displayAndBoxModel(): string[] {
  const result: string[] = []

  result.push('display', 'overflow')
  result.push(...minMax('width'))
  result.push(...minMax('height'))
  result.push(
    'box-sizing',
    'flex',
    'flex-basis',
    'flex-direction',
    'flex-grow',
    'flex-shrink',
    'flex-wrap',
    'align-content',
    'align-items',
    'align-self',
    'justify-content',
    'order',
  )
  result.push(...trbl('padding'))
  result.push(...border())
  result.push(...border('top'))
  result.push(...border('right'))
  result.push(...border('bottom'))
  result.push(...border('left'))
  result.push(...trbl('margin'))

  return result
}

function trbl(prefix?: string): string[] {
  const rules: string[] = []

  if (prefix) {
    rules.push(prefix)
    prefix = `${prefix}-`
  } else {
    prefix = ''
  }

  return rules.concat([
    `${prefix}top`,
    `${prefix}right`,
    `${prefix}bottom`,
    `${prefix}left`,
  ])
}

function minMax(suffix: string): string[] {
  return [suffix, `min-${suffix}`, `max-${suffix}`]
}

function border(infix?: string): string[] {
  const part = infix ? `-${infix}` : ''

  return [
    `border${part}`,
    `border${part}-width`,
    `border${part}-style`,
    `border${part}-color`,
    `border${part}-radius`,
  ]
}
