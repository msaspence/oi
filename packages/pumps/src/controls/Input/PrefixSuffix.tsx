import type { ReactNode } from 'react'

import { cva, cx } from '@msaspence/styled-system/css'
import { hasProperty } from '@msaspence/types'

import { Tooltip } from '../../display/Tooltip/Tooltip.tsx'

const suffixPrefixStyles = cva({
  base: {
    display: 'flex',
    height: '9',
    alignItems: 'center',
    alignSelf: 'center',
    border: '1px solid',
    borderColor: 'border',
    backgroundColor: 'background',
    fontSize: 'sm',
    paddingX: '3',
    paddingY: '0',
    '&.prefix': { borderRightWidth: '0', borderLeftRadius: 'md' },
    '&.suffix': { borderRightRadius: 'md', borderLeftWidth: '0' },
  },
  variants: {
    size: {
      xs: {
        height: 6,
        fontSize: 'xs',
        paddingX: 2,
        paddingY: 1,
        '&.prefix': { borderRightWidth: '0', borderLeftRadius: 'sm' },
        '&.suffix': { borderRightRadius: 'sm', borderLeftWidth: '0' },
      },
      sm: { height: 8, fontSize: 'sm', paddingX: 2, paddingY: 2 },
      md: { height: '38px', fontSize: 'md', paddingX: 2.5, paddingY: 3 },
      lg: { height: '46px', fontSize: 'lg', paddingX: 2.5, paddingY: 3 },
    },
    tooltip: { true: { cursor: 'pointer' }, false: { cursor: 'default' } },
  },
})

/**
 * Renders optional prefix or suffix content with consistent styling and tooltip support.
 *
 * @param prefix content rendered to the left of an input when provided
 * @param suffix content rendered to the right of an input when provided
 */
export function PrefixSuffix({
  prefix,
  suffix,
  size = 'md',
}: {
  prefix?: ReactNode | { content: ReactNode; tooltip?: string }
  suffix?: ReactNode | { content: ReactNode; tooltip?: string }
  size?: 'xs' | 'sm' | 'md' | 'lg'
}): ReactNode {
  const prefixSuffix = prefix ?? suffix
  if (!prefixSuffix) return null
  const content = (
    <div
      className={cx(
        suffixPrefixStyles({
          size,
          tooltip:
            hasProperty(prefixSuffix, 'tooltip') &&
            typeof prefixSuffix.tooltip === 'string',
        }),
        prefix ? 'prefix' : 'suffix',
      )}
    >
      {hasProperty(prefixSuffix, 'content')
        ? prefixSuffix.content
        : prefixSuffix}
    </div>
  )

  return (
    <Tooltip
      side={prefix ? 'bottom' : 'right'}
      tooltip={
        hasProperty(prefixSuffix, 'tooltip') &&
        typeof prefixSuffix.tooltip === 'string'
          ? prefixSuffix.tooltip
          : undefined
      }
    >
      {content}
    </Tooltip>
  )
}
