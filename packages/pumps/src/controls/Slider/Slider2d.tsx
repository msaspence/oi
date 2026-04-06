/* eslint-disable react/prop-types */
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { forwardRef, type ReactNode, useEffect, useRef, useState } from 'react'

import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Tooltip } from '../../display/Tooltip/Tooltip.tsx'

export interface Slider2dDatum {
  x: number
  y: number
  color: string
}

export type Slider2dProps = Omit<
  BaseSlider.Root.Props,
  'onChange' | 'className' | 'value' | 'defaultValue'
> & {
  className?: SystemStyleObject
  label?: ReactNode
  value: Slider2dDatum[]
  onChange: (value: Slider2dDatum[]) => void
  marks?: ({ value: number; label?: ReactNode } | number)[]
  minX?: number
  maxX?: number
  minY?: number
  maxY?: number
  xLabel?: string
  yLabel?: string
  xPercentage?: boolean
  yPercentage?: boolean
  values?: 'tooltip' | 'marks'
}

export const Slider2d = forwardRef<HTMLDivElement, Slider2dProps>(
  function Slider2d(props, ref) {
    const {
      className,
      label,
      marks,
      value,
      onChange,
      minX = 0,
      maxX = 100,
      minY = 0,
      maxY = 100,
      step,
      xLabel = 'X',
      yLabel = 'Y',
      xPercentage = false,
      values: valuesMode,
      ...rootProps
    } = props

    // We extract X values for the BaseSlider
    const xValues = value.map((d) => d.x)

    const [hoveredThumb, setHoveredThumb] = useState<number | null>(null)
    const [draggedThumb, setDraggedThumb] = useState<number | null>(null)
    const [activeThumb, setActiveThumb] = useState<number | null>(null)
    const thumbsRefs = useRef<Map<number, HTMLElement>>(new Map())

    // Track Ref to measure dimensions for X-axis calculation
    const trackRef = useRef<HTMLDivElement>(null)

    const [dragState, setDragState] = useState<{
      id: number
      startValY: number
      startY: number
      trackRect: DOMRect
      source: 'thumb' | 'track'
    } | null>(null)

    const isPointerInteraction = useRef(false)
    const pointerDownRef = useRef<{ clientY: number } | null>(null)

    // Handle X-axis changes from BaseSlider (KEYBOARD ONLY)
    // We let BaseSlider handle keyboard interactions naturally?
    // If we stopPropagation on pointerDown, BaseSlider won't drag with mouse, checks out.
    // But keyboard uses onKeyDown usually on the thumb.
    const handleXChange = (newXValues: number | readonly number[]) => {
      // Logic for when BaseSlider triggers change (e.g. keyboard or track click)
      const newXs = Array.isArray(newXValues) ? newXValues : [newXValues]

      // Find which thumb changed to set as active
      // We look for the first difference
      // Only set active thumb if it's a pointer interaction
      if (isPointerInteraction.current) {
        const changedIndex = newXs.findIndex((val, i) => val !== value[i]?.x)
        if (changedIndex !== -1) {
          setActiveThumb(changedIndex)

          // If we changed X via pointer but we are NOT dragging yet (meaning we clicked track),
          // we should initialize drag state so Y dragging works immediately without lifting mouse.
          if (!dragState && trackRef.current && pointerDownRef.current) {
            setDragState({
              id: changedIndex,
              startValY: value[changedIndex]?.y ?? 0,
              startY: pointerDownRef.current.clientY,
              trackRect: trackRef.current.getBoundingClientRect(),
              source: 'track',
            })
            // Also set dragged thumb for tooltip visibility
            setDraggedThumb(changedIndex)
          }
        }
      }

      const newValue = value.map((d, i) => {
        const val = newXs[i]
        const xVal = typeof val === 'number' ? val : d.x
        return { ...d, x: xVal }
      })
      onChange(newValue)
    }

    // Clear active state on interaction end
    // Clear active state on interaction end
    useEffect(() => {
      const handleGlobalPointerUp = (e: PointerEvent) => {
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

        if (activeThumb !== null) {
          checkAndSetHover(activeThumb)
          setActiveThumb(null)
        }
        if (draggedThumb !== null) {
          checkAndSetHover(draggedThumb)
          setDraggedThumb(null)
          setDragState(null)
        }
        isPointerInteraction.current = false
      }
      window.addEventListener('pointerup', handleGlobalPointerUp)
      return () => {
        window.removeEventListener('pointerup', handleGlobalPointerUp)
      }
    }, [activeThumb, draggedThumb])

    // Unified 2D Drag Handler
    useEffect(() => {
      if (!dragState) return

      const handlePointerMove = (e: PointerEvent) => {
        const { id, startY, startValY, trackRect } = dragState

        // --- X Axis Calculation ---
        let newX: number

        // Calculate position relative to track
        let infoX = e.clientX - trackRect.left
        // Clamp to track bounds
        infoX = Math.max(0, Math.min(trackRect.width, infoX))

        // Map to Value Range
        const percentageX = infoX / trackRect.width
        const rangeX = maxX - minX
        newX = minX + percentageX * rangeX

        // Apply step if defined
        if (step) {
          newX = Math.round((newX - minX) / step) * step + minX
        }

        // --- Y Axis Calculation ---
        // Calculate delta Y from start of drag
        // Inverting deltaPixelsY because screen Y decreases going up, but we want value to increase going up
        const deltaPixelsY = startY - e.clientY
        const rangeY = maxY - minY
        const sensitivityY = rangeY / 200 // 200px to traverse full range?
        let newY = startValY + deltaPixelsY * sensitivityY

        // Clamp Y
        newY = Math.max(minY, Math.min(maxY, newY))

        // Update State
        const newValue = [...value]

        // Check for crossing and swap if needed
        let currentId = id

        // Sort for collision check stability?
        // We know neighbors by index if we assume sorted, but BaseSlider enforces sort.
        // So we should maintain sort in our value array to match BaseSlider expectations.

        // Loop to handle jumping over multiple thumbs if moved fast
        // (Simple bubblesort-ish pass for the dragged item)
        // Check Left
        while (currentId > 0) {
          const leftNeighbor = newValue[currentId - 1]
          if (leftNeighbor && newX < leftNeighbor.x) {
            // Swap with left
            const temp = newValue[currentId]
            const left = newValue[currentId - 1]
            if (temp && left) {
              newValue[currentId] = left
              newValue[currentId - 1] = temp
              currentId--
            } else {
              break
            }
          } else {
            break
          }
        }
        // Check Right
        while (currentId < newValue.length - 1) {
          const rightNeighbor = newValue[currentId + 1]
          if (rightNeighbor && newX > rightNeighbor.x) {
            // Swap with right
            const temp = newValue[currentId]
            const right = newValue[currentId + 1]
            if (temp && right) {
              newValue[currentId] = right
              newValue[currentId + 1] = temp
              currentId++
            } else {
              break
            }
          } else {
            break
          }
        }

        // If index changed, update tracking
        if (currentId !== id) {
          setDragState({ ...dragState, id: currentId })
          setDraggedThumb(currentId)
          if (activeThumb !== null) setActiveThumb(currentId)
        }

        const item = newValue[currentId]
        if (item) {
          newValue[currentId] = { x: newX, y: newY, color: item.color }
          onChange(newValue)
        }
      }

      const handlePointerUp = () => {
        // Handled by global pointer up now to ensure consistent state
        // setDragState(null)
        // setDraggedThumb(null)
      }

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', handlePointerUp)
      return () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', handlePointerUp)
      }
    }, [dragState, value, onChange, minX, maxX, minY, maxY, step, activeThumb])

    // Helper to calculate rotation
    const getRotation = (y: number) => {
      // Map Y (minY..maxY) to Degrees (-135 .. 135) for a 270 degree dial
      const percentage = (y - minY) / (maxY - minY)
      const degrees = -135 + percentage * 270
      return `rotate(${degrees}deg)`
    }

    // Sort values by X for visual segments to be correct?
    // BaseSlider expects values to correspond to thumbs.
    // If we sort, we might mix up which thumb is which if they cross?
    // BaseSlider usually enforces order or allows crossing.
    // We will assume `value` order matches `thumbs` order.
    // For gradients, we need to know the visual order.
    // We'll create a sorted version just for computing the track segments
    const sortedIndices = value
      .map((d, i) => ({ ...d, originalIndex: i }))
      .sort((a, b) => a.x - b.x)

    return (
      <BaseSlider.Root
        className={css(
          {
            display: 'flex',
            width: 'full',
            flexDirection: 'column',
            _disabled: { opacity: 0.5 },
          },
          className,
        )}
        max={maxX}
        min={minX}
        onPointerDownCapture={(e) => {
          isPointerInteraction.current = true
          pointerDownRef.current = { clientY: e.clientY }
        }}
        onValueChange={handleXChange}
        ref={ref}
        step={step}
        thumbCollisionBehavior="push" // or "allow"? Existing used "push"
        value={xValues}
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
            height: 4, // Increased height for larger thumbs
            alignItems: 'center',
            cursor: 'pointer',
            touchAction: 'none',
          })}
        >
          <BaseSlider.Track
            className={css({
              position: 'relative',
              width: 'full',
              height: 1, // Thicker track
              borderRadius: 'full',
              backgroundColor: 'gray.200', // Fallback
            })}
            ref={trackRef}
          >
            {/* Custom Visual Track Segments */}
            {/* We render these absolute over the track */}
            {sortedIndices.map((d, i) => {
              const prev = sortedIndices[i - 1]
              const current = d

              // Segment from (prev ? prev.x : 0) to current.x
              const start = prev ? prev.x : minX
              const end = current.x

              const leftPct = ((start - minX) / (maxX - minX)) * 100
              const widthPct = ((end - start) / (maxX - minX)) * 100

              // Color:
              // If first segment (no prev): Solid color of current
              // If between: Gradient prev.color -> current.color
              // We handle the "after last" later

              return (
                <div
                  className={css({
                    position: 'absolute',
                    height: '100%',
                    borderRadius: 'full',
                  })}
                  key={`seg-${current.originalIndex}`}
                  style={{
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                    background: !prev
                      ? current.color
                      : `linear-gradient(in oklch to right, ${prev.color}, ${current.color})`,
                    // borderTopLeftRadius: i === 0 ? 'full' : undefined,
                  }}
                />
              )
            })}
            {/* Last segment: from last thumb to end */}
            {sortedIndices.length > 0 &&
              (() => {
                const last = sortedIndices[sortedIndices.length - 1]
                if (!last) return null
                const start = last.x
                const end = maxX

                const leftPct = ((start - minX) / (maxX - minX)) * 100
                const widthPct = ((end - start) / (maxX - minX)) * 100

                return (
                  <div
                    className={css({
                      position: 'absolute',
                      height: '100%',
                      borderRadius: 'full',
                    })}
                    key="seg-last"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      backgroundColor: last.color,
                    }}
                  />
                )
              })()}

            {value.map((datum, index) => {
              const thumbContent = (
                <BaseSlider.Thumb
                  className={css({
                    display: 'flex', // Larger (24px approx)
                    width: 4, // Larger (24px approx)
                    height: 4, // Larger (24px approx)
                    alignItems: 'center',
                    justifyContent: 'center', // Larger (24px approx)
                    border: '2px solid',
                    borderRadius: 'full',
                    backgroundColor: 'white',
                    boxShadow: 'md',
                    cursor: 'pointer', // Or move/grab
                    outline: 'none', // Larger (24px approx)
                    transition: 'transform 0.1s',
                    _active: { transform: 'scale(1.1)' },
                    _focusVisible: {
                      ring: '2px',
                      ringColor: 'primary',
                      ringOffset: '2px',
                    },
                    _hover: { transform: 'scale(1.05)' },
                  })}
                  data-slot="Slider2d-thumb"
                  index={index}
                  onPointerDown={(e) => {
                    // Stop BaseSlider from handling drag
                    e.stopPropagation()
                    e.preventDefault()

                    if (trackRef.current) {
                      setDraggedThumb(index)
                      setDragState({
                        id: index,
                        startValY: datum.y,
                        startY: e.clientY,
                        trackRect: trackRef.current.getBoundingClientRect(),
                        source: 'thumb',
                      })
                      // Capture pointer to window for smooth drag?
                      // Actually we use window event listener so capturing not strictly needed if we don't use setPointerCapture
                      // But prevents other hover effects maybe.
                      // (e.target as HTMLElement).setPointerCapture(e.pointerId)
                    }
                  }}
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
                        ? 30
                        : 10,
                    borderColor: datum.color, // Ensure above track segments
                  }}
                >
                  {/* Rotary Marker */}
                  <div
                    className={css({
                      position: 'absolute',
                      top: '0%',
                      width: '2px',
                      height: '50%',
                      transformOrigin: 'bottom center',
                    })}
                    style={{
                      backgroundColor: datum.color,
                      transform: `translateY(0%) ${getRotation(datum.y)}`,
                    }}
                  />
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
                        textAlign: 'center',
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
                      {Math.round(datum.x)}:{Math.round(datum.y)}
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
                    tooltip={
                      <div>
                        <div>
                          {xLabel}: {Math.round(datum.x)}
                        </div>
                        <div>
                          {yLabel}: {Math.round(datum.y)}
                        </div>
                      </div>
                    }
                  >
                    {thumbContent}
                  </Tooltip>
                )
              }

              return <div key={index}>{thumbContent}</div>
            })}
          </BaseSlider.Track>
        </BaseSlider.Control>
        {marks && (
          <div className={css({ position: 'relative', height: 4 })}>
            {marks.map((mark) => {
              const value = typeof mark === 'number' ? mark : mark.value
              let label = typeof mark === 'number' ? mark : mark.label

              if (xPercentage && typeof label === 'number') {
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
                    left: `${((value - minX) / (maxX - minX)) * 100}%`,
                    transform:
                      value === minX
                        ? 'translateX(0%)'
                        : value === maxX
                          ? 'translateX(-100%)'
                          : 'translateX(-50%)',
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
