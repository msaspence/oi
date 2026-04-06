import { Image } from '@radix-ui/react-avatar'

import { css, cx } from '@msaspence/styled-system/css'

export function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof Image>) {
  return (
    <Image
      className={cx(
        css({ width: 'full', height: 'full', aspectRatio: 'square' }),
        className,
      )}
      data-slot="avatar-image"
      {...props}
    />
  )
}
