import { type ComponentProps, forwardRef } from 'react'
import TextareaAutosize from 'react-textarea-autosize'

import { css, cx } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

type InputGroupTextareaProps = ComponentProps<typeof TextareaAutosize> & {
  textareaClassName?: SystemStyleObject
}
export const InputGroupTextarea = forwardRef<
  HTMLTextAreaElement,
  InputGroupTextareaProps
>(
  (
    { className, textareaClassName, ...props }: InputGroupTextareaProps,
    ref,
  ) => {
    return (
      <div
        className={cx(css({ position: 'relative', width: 'full' }), className)}
        data-slot="input-group-control"
      >
        <TextareaAutosize
          className={css(
            {
              display: 'block',
              width: 'full',
              height: 'full',
              border: 0,
              paddingX: 2.5,
              paddingY: 2,
              resize: 'none',
              _focus: { boxShadow: 'none', outline: 'none', ringWidth: 0 },
            },
            textareaClassName,
          )}
          maxRows={5}
          minRows={2}
          ref={ref}
          {...props}
        />
      </div>
    )
  },
)

InputGroupTextarea.displayName = 'InputGroupTextarea'
