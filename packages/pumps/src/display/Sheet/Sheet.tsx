import * as SheetPrimitive from '@radix-ui/react-dialog'
import type { SpringValues } from '@react-spring/web'
import { Controller } from '@react-spring/web'
import type { RefObject } from 'react'
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useMedia } from 'react-use'

import { getConfig } from '@msaspence/config'
import { css } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { usePersistedState } from '../../hooks/index.ts'
import { useSwipe } from './useSwipe.ts'

type PercentOrPixelSize = `${number}px` | `${number}%`
type Size = {
  xs?: PercentOrPixelSize
  sm?: PercentOrPixelSize
  md?: PercentOrPixelSize
  lg?: PercentOrPixelSize
  min?: PercentOrPixelSize
  max?: PercentOrPixelSize
}
type SlideSpringValues = { opacity: number; offset: number }
type Side = 'top' | 'bottom' | 'left' | 'right'
type SheetContextType = {
  bindCloseGesture: ReturnType<typeof useSwipe>
  bindOpenGesture: ReturnType<typeof useSwipe>
  drawerRef: RefObject<HTMLDivElement | null>
  isOpen: boolean
  isClosing: boolean
  isSideBySide: boolean
  side: Side
  styleSizeVariables: {
    '--sheet-size-xs': PercentOrPixelSize
    '--sheet-size-sm': PercentOrPixelSize
    '--sheet-size-md': PercentOrPixelSize
    '--sheet-size-lg': PercentOrPixelSize
    '--sheet-size-min': PercentOrPixelSize
    '--sheet-size-max': PercentOrPixelSize
  }
  springs: SpringValues<SlideSpringValues>
  handleOpenChange: (newIsOpen: boolean, velocity?: number) => void
}
const SheetContext = createContext<SheetContextType | null>(null)

const immediateAnimations = getConfig('immediateAnimations', 'boolean')
export function Sheet({
  className,
  defaultOpen,
  open: openProp,
  onOpenChange,
  stateKey,
  side = 'right',
  size = {},
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Root> & {
  className?: SystemStyleObject
  side?: Side
  size?: Size
  stateKey?: string
}) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const isLargeWidth = useMedia('(min-width: 1024px)')
  const isLargeHeight = useMedia('(min-height: 1024px)')
  const isSideBySide =
    side === 'left' || side === 'right' ? isLargeWidth : isLargeHeight
  const [isClosing, setIsClosing] = useState(false)
  const [openState, setOpen] = usePersistedState(
    stateKey,
    openProp ?? defaultOpen ?? false,
  )
  const isOpen = openProp ?? openState ?? false

  const springs = useMemo(
    () =>
      new Controller<SlideSpringValues>({
        opacity: isOpen ? 0 : 1,
        offset: isOpen ? 0 : 100,
        config: { clamp: true },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [], // Intentionally empty we only need to use isOpen on mounting
  )
  const handleOpenChange = useCallback(
    (newIsOpen: boolean, velocity?: number) => {
      setIsClosing(!newIsOpen)
      springs.start({
        onResolve: () => {
          setIsClosing(false)
          if (!newIsOpen) {
            setOpen(false)
          }
        },
        to: { opacity: newIsOpen ? 0 : 1, offset: newIsOpen ? 0 : 100 },
        config: (key) => ({
          ...(velocity === undefined || key === 'opacity' ? {} : { velocity }),
          friction: newIsOpen ? 15 : 10,
        }),
        immediate: immediateAnimations,
      })
      onOpenChange?.(newIsOpen)
      if (newIsOpen) {
        setOpen(newIsOpen)
      }
    },
    [springs, onOpenChange, setOpen],
  )
  const bindCloseGesture = useSwipe({
    side,
    onReset: () => {
      handleOpenChange(true)
    },
    onComplete: ({ directionVelocity }) => {
      handleOpenChange(false, directionVelocity)
    },
    onDrag: ({ progress }) => {
      springs.start({
        to: { opacity: progress, offset: progress * 100 },
        immediate: true,
      })
    },
    targetRef: drawerRef,
  })
  const bindOpenGesture = useSwipe({
    invert: true,
    onReset: () => {
      handleOpenChange(false)
    },
    onComplete: ({ directionVelocity }) => {
      handleOpenChange(true, directionVelocity)
    },
    onDrag: ({ progress }) => {
      onOpenChange?.(true)
      setOpen(true)
      springs.start({
        to: { opacity: 1 - progress, offset: (1 - progress) * 100 },
        immediate: true,
      })
    },
    side,
    targetRef: drawerRef,
  })

  const contextValue = useMemo(
    () => ({
      bindCloseGesture,
      bindOpenGesture,
      drawerRef,
      springs: springs.springs,
      handleOpenChange,
      side,
      isClosing,
      isOpen,
      isSideBySide,
      styleSizeVariables: {
        '--sheet-size-xs': size.xs ?? '95%',
        '--sheet-size-sm': size.sm ?? '80%',
        '--sheet-size-md': size.md ?? '60%',
        '--sheet-size-lg': size.lg ?? '40%',
        '--sheet-size-min': size.min ?? '300px',
        '--sheet-size-max': size.max ?? '1024px',
      },
    }),
    [
      bindCloseGesture,
      bindOpenGesture,
      drawerRef,
      springs,
      handleOpenChange,
      side,
      isSideBySide,
      size,
      isOpen,
      isClosing,
    ],
  )
  return (
    <div className={css({ height: '100%' }, className)} data-slot="Sheet-root">
      <SheetContext.Provider value={contextValue}>
        <SheetPrimitive.Root
          {...props}
          modal={!isSideBySide}
          onOpenChange={handleOpenChange}
          open={isOpen}
        />
      </SheetContext.Provider>
    </div>
  )
}

export function useSheetContext() {
  const context = useContext(SheetContext)
  if (!context) {
    throw new Error('useSheetContext must be used within a Sheet')
  }
  return context
}
