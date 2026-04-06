import type { FileUIPart } from 'ai'
import { PaperclipIcon, XIcon } from 'lucide-react'
import type { HTMLAttributes } from 'react'

import { Button } from '@msaspence/pumps'
import { Tooltip } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

export const messageAttachmentRemoveButtonBaseStyles = css({
  width: 6,
  height: 6,
  padding: 0,
  borderRadius: 'full',
  opacity: 0,
  transitionDuration: '150ms',
  transitionProperty: 'opacity',
  transitionTimingFunction: 'ease-in-out',
  '[data-message-attachment]:focus-within &': { opacity: 1 },
  '[data-message-attachment]:hover &': { opacity: 1 },
  '& svg': { width: 3, height: 3 },
})

export type MessageAttachmentProps = HTMLAttributes<HTMLDivElement> & {
  data: FileUIPart
  className?: string
  onRemove?: () => void
}

export function MessageAttachment({
  data,
  className,
  onRemove,
  ...props
}: MessageAttachmentProps) {
  const filename = data.filename || ''
  const mediaType =
    data.mediaType?.startsWith('image/') && data.url ? 'image' : 'file'
  const isImage = mediaType === 'image'
  const attachmentLabel = filename || (isImage ? 'Image' : 'Attachment')

  return (
    <div
      className={cx(
        css({
          position: 'relative',
          overflow: 'hidden',
          width: 24,
          height: 24,
          borderRadius: 'lg',
        }),
        className,
      )}
      data-message-attachment
      {...props}
    >
      {isImage ? (
        <>
          <img
            alt={filename || 'attachment'}
            className={css({
              width: 'full',
              height: 'full',
              objectFit: 'cover',
            })}
            height={100}
            src={data.url}
            width={100}
          />
          {onRemove && (
            <Button
              aria-label="Remove attachment"
              className={cx(
                messageAttachmentRemoveButtonBaseStyles,
                css({
                  position: 'absolute',
                  top: 2,
                  right: 2,
                  backdropBlur: 'sm',
                  backgroundColor: 'background',
                  _hover: { backgroundColor: 'background' },
                }),
              )}
              onClick={(event) => {
                event.stopPropagation()
                onRemove()
              }}
              type="button"
              variant="ghost"
            >
              <XIcon />
            </Button>
          )}
        </>
      ) : (
        <>
          <Tooltip asChild tooltip={attachmentLabel}>
            <div
              className={css({
                display: 'flex',
                width: 'full',
                height: 'full',
                flexShrink: 0,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'lg',
                backgroundColor: 'muted',
                color: 'muted.foreground',
                cursor: 'pointer',
              })}
            >
              <PaperclipIcon className={css({ width: 4, height: 4 })} />
            </div>
          </Tooltip>
          {onRemove && (
            <Button
              aria-label="Remove attachment"
              className={cx(
                messageAttachmentRemoveButtonBaseStyles,
                css({
                  flexShrink: 0,
                  backgroundColor: 'transparent',
                  _hover: { backgroundColor: 'accent' },
                }),
              )}
              onClick={(event) => {
                event.stopPropagation()
                onRemove()
              }}
              type="button"
              variant="ghost"
            >
              <XIcon />
            </Button>
          )}
        </>
      )}
    </div>
  )
}
