import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useMedia } from 'react-use'

import { useDebugMode } from '@msaspence/client-context'

export function useConversationScrolling(messageComponent: string) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const { isDebugMode } = useDebugMode()
  const isLargeWidth = useMedia('(min-width: 1024px)')
  const [isAtBottom, setIsAtBottom] = useState(true)
  const paddingRef = useRef<HTMLDivElement>(null)
  const recalculateAtBottom = useCallback(() => {
    const domNode = scrollRef.current
    if (!domNode) return
    setIsAtBottom(
      domNode.scrollHeight - domNode.scrollTop - domNode.clientHeight <= 20,
    )
  }, [scrollRef])
  const recalculatePadding = useCallback(() => {
    const domNode = scrollRef.current
    const padNode = paddingRef.current
    if (!domNode || !padNode) return
    const messageNodes = domNode.querySelectorAll<HTMLDivElement>(
      `[data-component="${messageComponent}"]`,
    )
    const reversedMessageNodes = Array.from(messageNodes).reverse()
    const lastUserMessageIndex = reversedMessageNodes.findIndex((node) => {
      return node.getAttribute('data-message-role') === 'user'
    })
    const lastUserMessage = reversedMessageNodes[lastUserMessageIndex] || null
    if (!lastUserMessage || !domNode) return

    const lastUserMessageOffsetBottom =
      domNode.scrollHeight -
      parseInt(padNode.style.height || '0') -
      lastUserMessage?.offsetTop

    if (lastUserMessageOffsetBottom < domNode.clientHeight) {
      const safeAreaTop = getComputedStyle(document.documentElement)
        .getPropertyValue('--safe-area-inset-top')
        .trim()
      const neededPadding =
        domNode.clientHeight -
        lastUserMessageOffsetBottom -
        (isDebugMode && !isLargeWidth ? 25 : 15) -
        (parseInt(safeAreaTop) || 0)
      padNode.style.height = `${neededPadding}px`
    } else {
      padNode.style.height = '12px'
    }

    if (lastUserMessageIndex === 0) {
      scrollRef.current?.scrollTo({
        top: lastUserMessage?.offsetTop - 10,
        behavior: 'smooth',
      })
    }
    recalculateAtBottom()
  }, [messageComponent, recalculateAtBottom, isDebugMode, isLargeWidth])

  const mutationObserver = useMemo(() => {
    return new MutationObserver(recalculatePadding)
  }, [recalculatePadding])

  useEffect(() => {
    const domNode = scrollRef.current
    if (domNode) {
      mutationObserver.observe(domNode, { childList: true, subtree: true })
      recalculatePadding()
    }
    let animationFrame: number
    const interval = setInterval(() => {
      animationFrame = requestAnimationFrame(recalculatePadding)
    }, 1000 / 60)
    const scrollNode = scrollRef.current
    scrollNode?.addEventListener('scroll', recalculateAtBottom)
    return () => {
      mutationObserver.disconnect()
      clearInterval(interval)
      scrollNode?.removeEventListener('scroll', recalculateAtBottom)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [
    paddingRef,
    mutationObserver,
    recalculatePadding,
    scrollRef,
    recalculateAtBottom,
  ])

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [scrollRef])

  return { scrollRef, paddingRef, scrollToBottom, isAtBottom }
}
