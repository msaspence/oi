import { useDrag } from '@use-gesture/react'
import type { RefObject } from 'react'
import { useRef } from 'react'

import { hasProperty } from '@msaspence/types'

type CallbackProps = {
  direction: number
  isFlickingToClose: boolean
  isPastThreshold: boolean
  isOffScreen: boolean
  movement: number
  progress: number
  directionProgress: number
  directionVelocity: number
  velocity: number
}
// const MIN_ITERATIONS_FOR_GESTURE = 10
export function useSwipe({
  invert = false,
  onComplete,
  onReset,
  onDrag,
  side: originalSide,
  targetRef,
  touchOnly = true,
}: {
  invert?: boolean
  side: 'right' | 'left' | 'top' | 'bottom'
  onReset: (props: CallbackProps) => void
  onComplete: (props: CallbackProps) => void
  onDrag: (props: CallbackProps) => void
  targetRef: RefObject<HTMLDivElement | null>
  touchOnly?: boolean
}) {
  const movementRef = useRef(0)
  const side = invert ? INVERTED_SIDES[originalSide] : originalSide
  const isHorizontal = side === 'right' || side === 'left'
  const initialDirectionRef = useRef(0)
  return useDrag(
    (state) => {
      const {
        direction: [dx, dy],
        event,
        first,
        last,
        movement: [mx, my],
        velocity: [vx, vy],
        xy: [px, py],
      } = state

      if (
        hasProperty(event.target, 'closest') &&
        typeof event.target?.closest === 'function' &&
        event.target?.closest('[data-prevent-swipe]')
      )
        return
      const isMouseEvent =
        hasProperty(event, 'pointerType') && event.pointerType === 'mouse'
      if (isMouseEvent && touchOnly) return
      const currentTarget = event.currentTarget as HTMLElement | null
      if (!currentTarget) return

      const invertDirection = side === 'left' || side === 'top' ? -1 : 1
      const movement = (isHorizontal ? mx : my) * invertDirection
      const velocity = isHorizontal ? vx : vy
      const direction = (isHorizontal ? dx : dy) * invertDirection
      if (first) initialDirectionRef.current = direction
      if (initialDirectionRef.current !== 1) return
      const position = isHorizontal ? px : py

      const size =
        (isHorizontal
          ? (targetRef.current ?? currentTarget)?.offsetWidth
          : (targetRef.current ?? currentTarget)?.offsetHeight) || 200
      const screenSize = isHorizontal ? window.innerWidth : window.innerHeight

      const progress = Math.max(
        Math.min((movement - movementRef.current) / size, 1),
        0,
      )
      const isCancelled = state.event.type === 'pointercancel'
      const isOffScreen = position > screenSize - 10 || position < 10
      const isFlickingToClose = !isCancelled && velocity > 0.5 && direction > 0
      const isPastThreshold = progress > 0.5

      const callbackProps: CallbackProps = {
        isFlickingToClose,
        isPastThreshold,
        isOffScreen,
        movement,
        direction,
        progress,
        directionProgress: progress * invertDirection,
        velocity: velocity * 0.5,
        directionVelocity: velocity * invertDirection * 0.5,
      }
      if (last) {
        if (isFlickingToClose || isPastThreshold || isOffScreen) {
          onComplete(callbackProps)
        } else {
          onReset(callbackProps)
        }
      } else if (!first && movement > 0) {
        onDrag(callbackProps)
      }
    },
    { axis: isHorizontal ? 'x' : 'y', pointer: { touch: true } },
  )
}

const INVERTED_SIDES = {
  right: 'left',
  left: 'right',
  top: 'bottom',
  bottom: 'top',
}
