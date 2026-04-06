import { useMeasure } from '@react-hookz/web'
import type { UIMessage } from 'ai'
import { ChevronDownIcon } from 'lucide-react'
import { type HTMLAttributes, useState } from 'react'

import { Button } from '@msaspence/pumps'
import { css, cva, cx } from '@msaspence/styled-system/css'

export type MessageContentProps = HTMLAttributes<HTMLDivElement> & {
  role: UIMessage['role']
}

const styles = cva({
  base: {
    position: 'relative',
    display: 'flex',
    overflow: 'hidden',
    width: 'fit-content',
    maxWidth: 'full',
    boxSizing: 'content-box',
    flexDirection: 'column',
    fontSize: 'sm',
    gap: '2',
    transition: 'height 0.3s ease',
  },
  variants: {
    isExpanded: {
      true: { _after: { opacity: '0' } },
      false: { cursor: 'pointer' },
    },
    isExpandable: {
      true: {
        paddingBottom: 9,
        _after: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: 'full',
          height: 10,
          background:
            'linear-gradient(to top, {colors.secondary} 30%, transparent)',
          content: '""',
          transition: 'opacity 0.3s ease',
        },
        '&:hover': { backgroundColor: 'muted' },
      },
      false: { cursor: 'default' },
    },
    role: {
      assistant: { color: 'foreground' },
      user: {
        borderRadius: 'lg',
        marginLeft: 'auto',
        backgroundColor: 'secondary',
        color: 'foreground',
        paddingX: 4,
        paddingY: 3,
      },
      system: { display: 'none' },
    },
  },
})

const iconStyles = cva({
  base: { transition: 'transform 0.3s ease' },
  variants: {
    isExpanded: { true: { transform: 'rotate(180deg)' }, false: {} },
  },
})
export function MessageContent({
  children,
  className,
  role,
  ...props
}: MessageContentProps) {
  const [dimensions, ref] = useMeasure<HTMLDivElement>()
  const [isExpanded, setIsExpanded] = useState(role !== 'user')

  const isExpandable =
    role === 'user' && !!(dimensions?.height && dimensions.height > 72)
  const toggleExpanded = () => {
    setIsExpanded((prev) => !prev)
  }
  return (
    <div
      className={cx(styles({ role, isExpandable, isExpanded }), className)}
      style={{
        height: isExpandable
          ? isExpanded
            ? (dimensions?.height ?? 'auto')
            : '48px'
          : undefined,
      }}
      {...props}
      onClick={() => {
        if (isExpandable && isExpanded === false) {
          toggleExpanded()
        }
      }}
    >
      <div ref={ref}>{children}</div>
      {isExpandable && (
        <Button
          className={css({
            position: 'absolute',
            zIndex: 10,
            right: '50%',
            bottom: 5,
            borderRadius: 'full',
            transform: 'translateX(50%)',
            transition: 'opacity 0.3s ease',
          })}
          icon={<ChevronDownIcon className={iconStyles({ isExpanded })} />}
          onClick={(event) => {
            event.stopPropagation()
            toggleExpanded()
          }}
          size="xs"
          variant="outline"
        >
          Show {isExpanded ? 'less' : 'more'}
        </Button>
      )}
    </div>
  )
}
