import type { TSESLint, TSESTree } from '@typescript-eslint/utils'
import { ESLintUtils } from '@typescript-eslint/utils'

type Options = []
type MessageIds = 'preferLonghand'

const createRule = ESLintUtils.RuleCreator(
  () => 'https://github.com/msaspence/oi',
)

// Mapping of abbreviated properties to their longhand equivalents
// Based on Panda CSS documentation: https://panda-css.com/docs/utilities/
const abbreviationMap: Record<string, string> = {
  // Margin
  m: 'margin',
  mt: 'marginTop',
  mr: 'marginRight',
  mb: 'marginBottom',
  ml: 'marginLeft',
  mx: 'marginX',
  my: 'marginY',
  ms: 'marginInlineStart',
  me: 'marginInlineEnd',

  // Padding
  p: 'padding',
  pt: 'paddingTop',
  pr: 'paddingRight',
  pb: 'paddingBottom',
  pl: 'paddingLeft',
  px: 'paddingX',
  py: 'paddingY',
  ps: 'paddingInlineStart',
  pe: 'paddingInlineEnd',

  // Width/Height
  w: 'width',
  h: 'height',
  minW: 'minWidth',
  maxW: 'maxWidth',
  minH: 'minHeight',
  maxH: 'maxHeight',

  // Background
  bg: 'background',
  bgColor: 'backgroundColor',
  bgPosition: 'backgroundPosition',
  bgPositionX: 'backgroundPositionX',
  bgPositionY: 'backgroundPositionY',
  bgAttachment: 'backgroundAttachment',
  bgClip: 'backgroundClip',
  bgOrigin: 'backgroundOrigin',
  bgImage: 'backgroundImage',
  bgRepeat: 'backgroundRepeat',
  bgBlendMode: 'backgroundBlendMode',
  bgSize: 'backgroundSize',
  bgGradient: 'backgroundGradient',

  // Position
  pos: 'position',

  // Flex
  flexDir: 'flexDirection',

  // Other utilities
  // Note: ringColor is kept as-is per the problem statement
  // ("Short form is fine so for example ringColor rather than outlineColor is OK")
}

interface PropertyInfo {
  key: string
  node: TSESTree.Property
  longhand: string
}

export const preferLonghandPropertiesRule = createRule<Options, MessageIds>({
  name: 'prefer-longhand-properties',
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Prefer longhand property names over abbreviated ones in Panda CSS',
    },
    fixable: 'code',
    schema: [],
    messages: {
      preferLonghand:
        'Prefer longhand property "{{longhand}}" over abbreviated "{{abbreviated}}".',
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

        checkObjectExpression(objectExpression)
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
            checkObjectExpression(baseObject)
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

              const variantStyles = getObjectExpression(
                variant.value as TSESTree.Expression,
              )

              if (!variantStyles) {
                continue
              }

              checkObjectExpression(variantStyles)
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

      checkObjectExpression(expression)
    }

    function checkObjectExpression(node: TSESTree.ObjectExpression) {
      for (const property of node.properties) {
        if (property.type !== 'Property' || property.kind !== 'init') {
          continue
        }

        const info = getPropertyInfo(property)

        if (info) {
          reportAbbreviation(info)
        }

        // Check nested objects
        const valueExpression = getObjectExpression(
          property.value as TSESTree.Expression,
        )

        if (valueExpression) {
          checkObjectExpression(valueExpression)
        }

        // Check arrays of objects
        if (property.value.type === 'ArrayExpression') {
          for (const element of property.value.elements) {
            if (!element) {
              continue
            }

            const nested = getObjectExpression(element)

            if (nested) {
              checkObjectExpression(nested)
            }
          }
        }
      }
    }

    function getPropertyInfo(
      property: TSESTree.Property,
    ): PropertyInfo | undefined {
      if (property.computed) {
        return undefined
      }

      const key = getPropertyKey(property)

      if (!key) {
        return undefined
      }

      const longhand = abbreviationMap[key]

      if (!longhand) {
        return undefined
      }

      return { key, node: property, longhand }
    }

    function reportAbbreviation(info: PropertyInfo) {
      const sourceCode = context.getSourceCode()

      context.report({
        node: info.node.key,
        messageId: 'preferLonghand',
        data: { abbreviated: info.key, longhand: info.longhand },
        fix(fixer: TSESLint.RuleFixer) {
          const keyNode = info.node.key

          if (keyNode.type === 'Identifier') {
            return fixer.replaceText(keyNode, info.longhand)
          }

          if (keyNode.type === 'Literal') {
            // Handle quoted property names
            const quote = sourceCode.getText(keyNode)[0]
            return fixer.replaceText(
              keyNode,
              `${quote}${info.longhand}${quote}`,
            )
          }

          return null
        },
      })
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

const plugin = {
  rules: { 'prefer-longhand-properties': preferLonghandPropertiesRule },
}

export default plugin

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
