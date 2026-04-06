import { OTPInput, OTPInputContext, REGEXP_ONLY_DIGITS } from 'input-otp'
import type { ComponentProps } from 'react'
import { forwardRef, useContext } from 'react'
import { useController } from 'react-hook-form'

import { css, cx } from '@msaspence/styled-system/css'
import { cq } from '@msaspence/styled-system/patterns'

export type PasscodeProps = {
  autoFocus?: boolean
  className?: string
  defaultValue?: string
  id?: string
  disabled?: boolean
  onChange?: ComponentProps<typeof OTPInput>['onChange']
  name: string
  value?: string
}

export const Passcode = forwardRef<HTMLInputElement, PasscodeProps>(
  function Passcode(
    {
      autoFocus = false,
      className,
      defaultValue,
      id,
      disabled,
      onChange,
      value,
      name,
    }: PasscodeProps,
    ref,
  ) {
    const { field } = (() => {
      try {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        return useController({ name })
      } catch {
        return { field: null }
      }
    })()
    return (
      <div className={cx(className, cq())}>
        <OTPInput
          autoFocus={autoFocus}
          className={css({ _disabled: { cursor: 'not-allowed' } })}
          containerClassName={css({
            borderRadius: 'md',
            '&:has([disabled])': { opacity: '0.5' },
          })}
          data-slot="input-otp"
          defaultValue={defaultValue}
          disabled={disabled}
          id={id ?? name}
          maxLength={6}
          onChange={onChange}
          pattern={REGEXP_ONLY_DIGITS}
          ref={ref}
          value={value ?? field?.value}
        >
          <div
            className={cx(
              'passcode-slots',
              css({
                display: 'flex',
                alignItems: 'center',
                gap: { base: '0', '@/condensedPasscode': '2' },
              }),
            )}
          >
            <PasscodeSlot className="first" index={0} />
            <PasscodeSlot index={1} />
            <PasscodeSlot index={2} />
            <PasscodeSlot index={3} />
            <PasscodeSlot index={4} />
            <PasscodeSlot className="last" index={5} />
          </div>
        </OTPInput>
      </div>
    )
  },
)
Passcode.displayName = 'Passcode'

function PasscodeSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & { index: number }) {
  const inputOTPContext = useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      className={cx(
        css({
          position: 'relative',
          zIndex: '0',
          display: 'flex',
          width: '9',
          height: '9',
          flexGrow: { base: '1', '@/condensedPasscode': '0' },
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid token(colors.border)',
          borderRadius: { base: '0', '@/condensedPasscode': 'md' },
          borderLeftColor: {
            base: 'transparent',
            '@/condensedPasscode': 'border',
          },
          backgroundColor: 'transparent',
          boxShadow: 'xs',
          fontSize: 'sm',
          outline: 'none',
          transition: 'all',
          _disabled: {
            cursor: 'not-allowed',
            opacity: '0.5',
            pointerEvents: 'none',
          },
          _first: {
            borderLeftColor: 'border',
            borderBottomLeftRadius: 'md',
            borderTopLeftRadius: 'md',
          },
          _invalid: { borderColor: 'destructive' },

          _last: { borderBottomRightRadius: 'md', borderTopRightRadius: 'md' },
          '&[data-active="true"]': {
            zIndex: '10',
            borderColor: 'ring',
            borderLeftColor: 'ring',
            ring: '3px',
            ringColor: 'ring/50',
            _first: { borderLeftColor: 'ring' },
            '&[aria-invalid]': {
              borderColor: 'destructive',
              ringColor: 'destructive/20',
            },
          },
        }),
        className,
      )}
      data-active={isActive}
      data-slot="input-otp-slot"
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div
          className={css({
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            inset: '0',
            pointerEvents: 'none',
          })}
        >
          <div
            className={css({
              width: '1px',
              height: '4',
              animationStyle: 'caret-blink',
              backgroundColor: 'foreground',
            })}
          ></div>
        </div>
      )}
    </div>
  )
}
