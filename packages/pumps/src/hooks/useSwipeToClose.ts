import { useDrag } from '@use-gesture/react'
import type { RefObject } from 'react'
import { useRef } from 'react'

import { hasProperty } from '@msaspence/types'

export function useSwipeToClose({
  elementRef,
  side,
  onClose,
  open,
}: {
  elementRef: RefObject<HTMLElement | null>
  side: 'top' | 'right' | 'bottom' | 'left'
  onClose: () => void
  open: boolean
}) {
  const animationRef = useRef<Animation | null>(null)
  return useDrag(
    (state) => {
      const {
        direction: [dx, dy],
        event,
        first,
        last,
        movement: [mx, my],
        velocity: [vx, vy],
      } = state
      const isMouseEvent =
        hasProperty(event, 'pointerType') && event.pointerType === 'mouse'
      const element = elementRef.current

      if (isMouseEvent) return
      if (!open) return
      if (!element) return

      const isHorizontal = side === 'right' || side === 'left'
      const size = 200
      let movement = isHorizontal ? mx : my
      const velocity = isHorizontal ? vx : vy
      const direction = isHorizontal ? dx : dy

      // Only allow dragging in the closing direction
      if (side === 'right' && movement < 0) movement = 0
      if (side === 'left' && movement > 0) movement = 0
      if (side === 'bottom' && movement < 0) movement = 0
      if (side === 'top' && movement > 0) movement = 0
      const dragDistance = Math.abs(movement)
      const progress = Math.min(dragDistance / size, 1)

      if (first) {
        // Cancel any existing animation and create a new one
        animationRef.current?.cancel()
        // Initialize the exit animation on drag start
        const exitKeyframes = getExitKeyframes(side)
        animationRef.current = element.animate(exitKeyframes, {
          duration: 300,
          easing: 'linear',
          fill: 'forwards',
        })
        // Ensure playbackRate is reset to forward direction
        animationRef.current.playbackRate = 1
        // Pause immediately so we can control it manually
        animationRef.current.pause()
      }

      if (animationRef.current && progress < 1) {
        // Scrub the animation based on drag progress
        animationRef.current.currentTime = progress * 300
      }

      if (last || progress === 1) {
        const isTowardClose =
          side === 'left' || side === 'top' ? direction < 0 : direction > 0

        const isFlickingToClose = velocity > 1 && isTowardClose
        if (progress > 0.5 || isFlickingToClose) {
          // Complete the animation and close the sheet
          animationRef.current?.play()
          animationRef.current?.finished.then(() => {
            // Disable CSS animations before closing to prevent Safari from
            // re-triggering the exit animation on top of our JS animation
            if (element) {
              element.style.animation = 'none'
            }
            onClose()
          })
        } else {
          // Reverse the animation back to start
          if (animationRef.current?.currentTime === 0) {
            // If the animation is already at the start, just cancel it
            animationRef.current.cancel()
          } else if (animationRef.current) {
            // Use playbackRate instead of reverse() for better Safari compatibility
            // reverse() can reset currentTime in Safari
            animationRef.current.playbackRate = -1
            animationRef.current.play()
          }
        }
      }
    },
    {
      axis: side === 'right' || side === 'left' ? 'x' : 'y',
      pointer: { touch: true },
    },
  )
}

function getExitKeyframes(side: 'top' | 'right' | 'bottom' | 'left') {
  switch (side) {
    case 'right':
      return [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: 'translateX(200px)', opacity: 0 },
      ]
    case 'left':
      return [
        { transform: 'translateX(0)', opacity: 1 },
        { transform: 'translateX(-200px)', opacity: 0 },
      ]
    case 'top':
      return [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-200px)', opacity: 0 },
      ]
    case 'bottom':
      return [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(200px)', opacity: 0 },
      ]
  }
}
