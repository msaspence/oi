import { type RefObject, useEffect } from 'react'

function isInteractiveElement(element: Element): boolean {
  const tagName = element.tagName.toLowerCase()
  return (
    tagName === 'input' ||
    tagName === 'textarea' ||
    tagName === 'select' ||
    element.hasAttribute('contenteditable')
  )
}

export function useOnTypingFocus(
  textareaRef: RefObject<HTMLTextAreaElement | HTMLInputElement | null>,
) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (textareaRef.current?.closest('[inert]')) return
      if (event.metaKey || event.ctrlKey) return

      if (
        event.target instanceof Element &&
        isInteractiveElement(event.target)
      ) {
        return
      }

      if (event.key.length !== 1) {
        return
      }

      const textarea = textareaRef.current
      if (!textarea) {
        return
      }

      event.preventDefault()

      textarea.focus()

      textarea.value = textarea.value + event.key
      textarea.selectionStart = textarea.value.length
      textarea.selectionEnd = textarea.value.length

      const inputEvent = new InputEvent('input', {
        bubbles: true,
        inputType: 'insertText',
        data: event.key,
      })
      textarea.dispatchEvent(inputEvent)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [textareaRef])
}
