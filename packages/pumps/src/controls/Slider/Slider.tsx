/* eslint-disable react/prop-types */
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { forwardRef, type ReactNode, useEffect, useRef, useState } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Tooltip } from '../../display/Tooltip/Tooltip.tsx'

export type SliderProps = Omit<
  BaseSlider.Root.Props,
  'onChange' | 'className'
> & {
  color?: string
  className?: SystemStyleObject
  label?: ReactNode
  marks?: ({ value: number; label?: ReactNode } | number)[]
  onChange: (value: number | readonly number[]) => void
  percentage?: boolean
  values?: 'tooltip' | 'marks'
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  function Slider(props, ref) {
    const {
      className,
      color,
      label,
      marks,
      value: valueProp,
      defaultValue,
      onChange,
      min = 0,
      max = 100,
      percentage,
      step,
      values: valuesMode,
      ...rootProps
    } = props
    const [stateValue, setStateValue] = useState<number | readonly number[]>(
      defaultValue ?? [0],
    )
    const currentValue = valueProp ?? stateValue
    const values = Array.isArray(currentValue) ? currentValue : [currentValue]

    const [hoveredThumb, setHoveredThumb] = useState<number | null>(null)
    const [draggedThumb, setDraggedThumb] = useState<number | null>(null)
    const [activeThumb, setActiveThumb] = useState<number | null>(null)
    const thumbsRefs = useRef<Map<number, HTMLElement>>(new Map())
    const isPointerInteraction = useRef(false)
    const lastEmittedValues = useRef<number[]>(
      Array.isArray(currentValue) ? [...currentValue] : [currentValue],
    )

    // Clear dragged state on global pointerup to handle release outside the thumb
    // Also explicitly check if we dropped OVER the thumb to restore hover state immediately
    // preventing flicker from drag-end to mouse-enter
    useEffect(() => {
      if (draggedThumb === null && activeThumb === null) return
      const handlePointerUp = (e: PointerEvent) => {
        const checkAndSetHover = (index: number) => {
          const thumb = thumbsRefs.current.get(index)
          if (thumb) {
            const rect = thumb.getBoundingClientRect()
            if (
              e.clientX >= rect.left &&
              e.clientX <= rect.right &&
              e.clientY >= rect.top &&
              e.clientY <= rect.bottom
            ) {
              setHoveredThumb(index)
            }
          }
        }

        if (draggedThumb !== null) {
          checkAndSetHover(draggedThumb)
          setDraggedThumb(null)
        }
        if (activeThumb !== null) {
          checkAndSetHover(activeThumb)
          setActiveThumb(null)
        }
        isPointerInteraction.current = false
      }
      window.addEventListener('pointerup', handlePointerUp)
      return () => window.removeEventListener('pointerup', handlePointerUp)
    }, [draggedThumb, activeThumb])

    useEffect(() => {
      lastEmittedValues.current = Array.isArray(currentValue)
        ? [...currentValue]
        : [currentValue]
    }, [currentValue])
    const handleValueChange = (newValue: number | readonly number[]) => {
      const currentValues = lastEmittedValues.current
      const nextValues = Array.isArray(newValue) ? newValue : [newValue]
      const valuesEqual =
        currentValues.length === nextValues.length &&
        currentValues.every((val, i) => val === nextValues[i])

      if (valuesEqual) {
        return
      }

      lastEmittedValues.current = [...nextValues]

      if (isPointerInteraction.current) {
        // Find changed index
        const changedIndex = nextValues.findIndex(
          (val, i) => val !== currentValues[i],
        )
        if (changedIndex !== -1) {
          setActiveThumb(changedIndex)
        }
      }
      onChange?.(newValue)
      if (valueProp === undefined) {
        setStateValue(newValue)
      }
    }
    const defaultStep = percentage ? 0.01 : 1

    return (
      <BaseSlider.Root
        className={css(
          {
            display: 'flex',
            width: 'full',
            flexDirection: 'column',
            paddingInline: 1,
            _disabled: { opacity: 0.5 },
          },
          className,
        )}
        defaultValue={defaultValue}
        max={max}
        min={min}
        onPointerDownCapture={() => {
          isPointerInteraction.current = true
        }}
        onValueChange={handleValueChange}
        ref={ref}
        step={step ?? defaultStep}
        thumbCollisionBehavior="push"
        value={valueProp}
        {...rootProps}
      >
        {label && (
          <div className={css({ marginBottom: 1 })}>
            <label
              className={css({
                color: 'gray.700',
                fontSize: 'sm',
                fontWeight: 'medium',
              })}
            >
              {label}
            </label>
          </div>
        )}
        <BaseSlider.Control
          className={css({
            position: 'relative',
            display: 'flex',
            width: 'full',
            height: 3.5,
            alignItems: 'center',
            cursor: 'pointer',
            touchAction: 'none',
          })}
        >
          <BaseSlider.Track
            className={css({
              position: 'relative',
              width: 'full',
              height: 1,
              borderRadius: 'full',
              backgroundColor: 'stone.300',
            })}
          >
            <BaseSlider.Indicator
              className={css({
                borderRadius: 'full',
                backgroundColor: 'primary',
              })}
              style={{ backgroundColor: color }}
            />
            {values.map((_, index) => {
              const thumbValue = values[index]
              const displayValue = percentage
                ? `${Math.round(thumbValue * 100)}%`
                : thumbValue

              const thumbContent = (
                <BaseSlider.Thumb
                  className={css({
                    display: 'flex',
                    width: 3,
                    height: 3,
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid',
                    borderColor: 'primary',
                    borderRadius: 'full',
                    backgroundColor: 'stone.50',
                    boxShadow: 'sm',
                    cursor: 'pointer',
                    outline: 'none',
                    transition: 'transform 0.1s',
                    _active: { transform: 'scale(1.2)' },
                    _focusVisible: {
                      ring: '2px',
                      ringColor: 'primary',
                      ringOffset: '2px',
                    },
                    _hover: { transform: 'scale(1.1)' },
                  })}
                  index={index}
                  onPointerDown={() => setDraggedThumb(index)}
                  onPointerEnter={() => setHoveredThumb(index)}
                  onPointerLeave={() => setHoveredThumb(null)}
                  ref={(node) => {
                    if (node) {
                      thumbsRefs.current.set(index, node)
                    } else {
                      thumbsRefs.current.delete(index)
                    }
                  }}
                  style={{
                    zIndex:
                      hoveredThumb === index || draggedThumb === index
                        ? 20
                        : undefined,
                    borderColor: color,
                  }}
                >
                  {valuesMode === 'marks' && (
                    <div
                      className={css({
                        position: 'absolute',
                        top: '100%',
                        border: '1px solid transparent',
                        marginTop: 1,
                        backgroundColor: 'transparent',
                        color: 'gray',
                        fontSize: '10px',
                        pointerEvents: 'none',
                        transition: 'background-color 0.2s, border-color 0.2s',
                        whiteSpace: 'nowrap',
                        ...(hoveredThumb === index || draggedThumb === index
                          ? {
                              backgroundColor: 'white',
                              borderColor: 'gray.300',
                              borderRadius: 'sm',
                              padding: '0 4px',
                            }
                          : {}),
                      })}
                    >
                      {displayValue}
                    </div>
                  )}
                </BaseSlider.Thumb>
              )

              if (valuesMode === 'tooltip') {
                return (
                  <Tooltip
                    asChild
                    key={index}
                    open={
                      hoveredThumb === index ||
                      draggedThumb === index ||
                      activeThumb === index
                    }
                    style={{ pointerEvents: 'none' }}
                    tooltip={displayValue.toString()}
                  >
                    {thumbContent}
                  </Tooltip>
                )
              }

              return <div key={index}>{thumbContent}</div>
            })}
          </BaseSlider.Track>
        </BaseSlider.Control>
        {(marks || valuesMode === 'marks') && (
          <div className={css({ position: 'relative', height: 4 })}>
            {(marks ?? []).map((mark) => {
              const value = typeof mark === 'number' ? mark : mark.value
              let label = typeof mark === 'number' ? mark : mark.label

              if (percentage && typeof label === 'number') {
                label = `${Math.round(label * 100)}%`
              }

              return (
                <div
                  className={css({
                    position: 'absolute',
                    color: 'gray',
                    fontSize: '10px',
                  })}
                  key={value}
                  style={{
                    left: `${((value - min) / ((max === min ? min + 1 : max) - min)) * 100}%`,
                    transform: 'translateX(-50%)',
                    // value === min
                    //   ? 'translateX(0%)'
                    //   : value === max
                    //     ? 'translateX(-100%)'
                    //     : 'translateX(-50%)',
                  }}
                >
                  {label}
                </div>
              )
            })}
          </div>
        )}
      </BaseSlider.Root>
    )
  },
)
