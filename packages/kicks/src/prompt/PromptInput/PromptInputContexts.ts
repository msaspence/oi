import type { FileUIPart } from 'ai'
import { createContext, type RefObject, useContext } from 'react'

export type AttachmentsContext = {
  files: (FileUIPart & { id: string })[]
  add: (files: File[] | FileList) => void
  remove: (id: string) => void
  clear: () => void
  openFileDialog: () => void
  fileInputRef: RefObject<HTMLInputElement | null>
}

export type TextInputContext = {
  value: string
  setInput: (v: string) => void
  clear: () => void
}

export type PromptInputControllerProps = {
  textInput: TextInputContext
  attachments: AttachmentsContext
  /** INTERNAL: Allows PromptInput to register its file textInput + "open" callback */
  __registerFileInput: (
    ref: RefObject<HTMLInputElement | null>,
    open: () => void,
  ) => void
}

export const PromptInputControllerContext =
  createContext<PromptInputControllerProps | null>(null)

export const ProviderAttachmentsContext =
  createContext<AttachmentsContext | null>(null)

export const LocalAttachmentsContext = createContext<AttachmentsContext | null>(
  null,
)

export function usePromptInputController() {
  const ctx = useContext(PromptInputControllerContext)
  if (!ctx) {
    throw new Error(
      'Wrap your component inside <PromptInputProvider> to use usePromptInputController().',
    )
  }
  return ctx
}

// Optional variants (do NOT throw). Useful for dual-mode components.
export function useOptionalPromptInputController() {
  return useContext(PromptInputControllerContext)
}

export function useProviderAttachments() {
  const ctx = useContext(ProviderAttachmentsContext)
  if (!ctx) {
    throw new Error(
      'Wrap your component inside <PromptInputProvider> to use useProviderAttachments().',
    )
  }
  return ctx
}

export function useOptionalProviderAttachments() {
  return useContext(ProviderAttachmentsContext)
}

export function usePromptInputAttachments() {
  const provider = useOptionalProviderAttachments()
  const local = useContext(LocalAttachmentsContext)
  const context = provider ?? local
  if (!context) {
    throw new Error(
      'usePromptInputAttachments must be used within a PromptInput or PromptInputProvider',
    )
  }
  return context
}
