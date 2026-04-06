import { css } from '@msaspence/styled-system/css'

import { useKeyPress } from '../../hooks/useKeyPress.ts'
import { isMac } from '../../isMac.ts'

export function HotKeyHint({
  keyCombo,
  onPress,
}: {
  keyCombo: string
  onPress: (event: Event) => void
}) {
  useKeyPress(keyCombo, { onDown: onPress })
  return (
    <div
      className={css({
        position: 'absolute',
        right: '0',
        bottom: '-7',
        '.cmd-down &': { opacity: 1, transform: 'translateY(0)' },
        '.text-selected .hotKey-c &': { opacity: '0 !important' },
        color: 'muted-foreground/50',
        fontSize: 'md',
        lg: {
          top: 2,
          right: 0,
          marginTop: '-2px',
          '.cmd-down &': {
            transform: 'translateX(calc(100% + var(--spacing-2)))',
          },
          fontSize: 'lg',
          transform: 'translateX(100%)',
        },
        opacity: 0,
        transform: 'translateY(-5px)',
        transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
      })}
    >
      {getHotKeyHintText(keyCombo)}
    </div>
  )
}

export function getHotKeyHintText(keyCombo: string | undefined) {
  if (!keyCombo) return ''
  return keyCombo
    .replace('alt', isMac ? '⌥' : 'Alt')
    .replace('cmd', isMac ? '⌘' : 'Ctrl')
}
