import { XIcon } from 'lucide-react'
import { forwardRef } from 'react'

import type { ButtonProps } from '../../controls/Button/Button.tsx'
import { Button } from '../../controls/Button/Button.tsx'
import { ButtonGroup } from '../../controls/Button/ButtonGroup.tsx'

export type TagProps = ButtonProps & {
  removable?: boolean
  onRemove?: () => void
}

export const Tag = forwardRef<HTMLButtonElement, TagProps>(function Tag(
  { removable, onRemove, size, variant, ...props }: TagProps,
  ref,
) {
  return (
    <ButtonGroup>
      <Button {...props} ref={ref} size={size} variant={variant} />
      {removable && (
        <Button
          aria-label="Remove"
          icon={<XIcon />}
          onClick={onRemove}
          size={size}
          variant={variant}
        />
      )}
    </ButtonGroup>
  )
})
