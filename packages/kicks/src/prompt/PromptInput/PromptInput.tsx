import type { ChatStatus, FileUIPart } from 'ai'
import {
  type ChangeEventHandler,
  type FormEvent,
  type FormEventHandler,
  type HTMLAttributes,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { v4 as uuid } from 'uuid'

import { InputGroup } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

import {
  LocalAttachmentsContext,
  useOptionalPromptInputController,
} from './PromptInputContexts.ts'

export type PromptInputMessage = { text: string; files: FileUIPart[] }

export type PromptInputProps = Omit<
  HTMLAttributes<HTMLFormElement>,
  'onSubmit' | 'onError'
> & {
  accept?: string
  multiple?: boolean
  globalDrop?: boolean
  syncHiddenInput?: boolean
  maxFiles?: number
  maxFileSize?: number
  onError?: (err: {
    code: 'max_files' | 'max_file_size' | 'accept'
    message: string
  }) => void
  onSubmit: (
    message: PromptInputMessage,
    event: FormEvent<HTMLFormElement>,
  ) => void | Promise<void>
  status?: ChatStatus
}

export function PromptInput({
  className,
  accept,
  multiple,
  globalDrop,
  syncHiddenInput,
  maxFiles,
  maxFileSize,
  onError,
  onSubmit,
  status,
  children,
  ...props
}: PromptInputProps) {
  const controller = useOptionalPromptInputController()
  const usingProvider = !!controller

  const inputRef = useRef<HTMLInputElement | null>(null)
  const anchorRef = useRef<HTMLSpanElement>(null)
  const formRef = useRef<HTMLFormElement | null>(null)

  useEffect(() => {
    const root = anchorRef.current?.closest('form')
    if (root instanceof HTMLFormElement) {
      formRef.current = root
    }
  }, [])

  const [items, setItems] = useState<(FileUIPart & { id: string })[]>([])
  const files = usingProvider ? controller.attachments.files : items

  const openFileDialogLocal = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const matchesAccept = useCallback(
    (file: File) => {
      if (!accept || accept.trim() === '') {
        return true
      }
      if (accept.includes('image/*')) {
        return file.type.startsWith('image/')
      }
      return true
    },
    [accept],
  )

  const addLocal = useCallback(
    (fileList: File[] | FileList) => {
      const incoming = Array.from(fileList)
      const accepted = incoming.filter((file) => matchesAccept(file))
      if (incoming.length > 0 && accepted.length === 0) {
        onError?.({
          code: 'accept',
          message: 'No files match the accepted types.',
        })
        return
      }

      const withinSize = (file: File) =>
        typeof maxFileSize === 'number' ? file.size <= maxFileSize : true
      const sized = accepted.filter(withinSize)
      if (accepted.length > 0 && sized.length === 0) {
        onError?.({
          code: 'max_file_size',
          message: 'All files exceed the maximum size.',
        })
        return
      }

      setItems((prev) => {
        const capacity =
          typeof maxFiles === 'number'
            ? Math.max(0, maxFiles - prev.length)
            : undefined
        const capped =
          typeof capacity === 'number' ? sized.slice(0, capacity) : sized
        if (typeof capacity === 'number' && sized.length > capacity) {
          onError?.({
            code: 'max_files',
            message: 'Too many files. Some were not added.',
          })
        }

        const next: (FileUIPart & { id: string })[] = capped.map((file) => ({
          id: uuid(),
          type: 'file',
          url: URL.createObjectURL(file),
          mediaType: file.type,
          filename: file.name,
        }))

        return prev.concat(next)
      })
    },
    [matchesAccept, maxFiles, maxFileSize, onError],
  )

  const removeLocal = useCallback((id: string) => {
    setItems((prev) => {
      const found = prev.find((file) => file.id === id)
      if (found?.url) {
        URL.revokeObjectURL(found.url)
      }
      return prev.filter((file) => file.id !== id)
    })
  }, [])

  const clearLocal = useCallback(() => {
    setItems((prev) => {
      for (const file of prev) {
        if (file.url) {
          URL.revokeObjectURL(file.url)
        }
      }
      return []
    })
  }, [])

  const add = useCallback(
    (fileList: File[] | FileList) => {
      if (usingProvider && controller) {
        controller.attachments.add(fileList)
        return
      }
      addLocal(fileList)
    },
    [addLocal, controller, usingProvider],
  )

  const remove = useCallback(
    (id: string) => {
      if (usingProvider && controller) {
        controller.attachments.remove(id)
        return
      }
      removeLocal(id)
    },
    [controller, removeLocal, usingProvider],
  )

  const clear = useCallback(() => {
    if (usingProvider && controller) {
      controller.attachments.clear()
      return
    }
    clearLocal()
  }, [clearLocal, controller, usingProvider])

  const openFileDialog = useCallback(() => {
    if (usingProvider && controller) {
      controller.attachments.openFileDialog()
      return
    }
    openFileDialogLocal()
  }, [controller, openFileDialogLocal, usingProvider])

  useEffect(() => {
    if (!usingProvider || !controller) {
      return
    }
    controller.__registerFileInput(inputRef, () => inputRef.current?.click())
  }, [controller, usingProvider])

  useEffect(() => {
    if (syncHiddenInput && inputRef.current && files.length === 0) {
      inputRef.current.value = ''
    }
  }, [files, syncHiddenInput])

  useEffect(() => {
    const form = formRef.current
    if (!form) {
      return
    }

    const onDragOver = (event: DragEvent) => {
      if (event.dataTransfer?.types?.includes('Files')) {
        event.preventDefault()
      }
    }
    const onDrop = (event: DragEvent) => {
      if (event.dataTransfer?.types?.includes('Files')) {
        event.preventDefault()
      }
      if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
        add(event.dataTransfer.files)
      }
    }

    form.addEventListener('dragover', onDragOver)
    form.addEventListener('drop', onDrop)
    return () => {
      form.removeEventListener('dragover', onDragOver)
      form.removeEventListener('drop', onDrop)
    }
  }, [add])

  useEffect(() => {
    if (!globalDrop) {
      return
    }

    const onDragOver = (event: DragEvent) => {
      if (event.dataTransfer?.types?.includes('Files')) {
        event.preventDefault()
      }
    }
    const onDrop = (event: DragEvent) => {
      if (event.dataTransfer?.types?.includes('Files')) {
        event.preventDefault()
      }
      if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
        add(event.dataTransfer.files)
      }
    }

    document.addEventListener('dragover', onDragOver)
    document.addEventListener('drop', onDrop)
    return () => {
      document.removeEventListener('dragover', onDragOver)
      document.removeEventListener('drop', onDrop)
    }
  }, [add, globalDrop])

  useEffect(
    () => () => {
      if (usingProvider) {
        return
      }
      for (const file of files) {
        if (file.url) {
          URL.revokeObjectURL(file.url)
        }
      }
    },
    [files, usingProvider],
  )

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (event) => {
      if (event.currentTarget.files) {
        add(event.currentTarget.files)
      }
    },
    [add],
  )

  const convertBlobUrlToDataUrl = useCallback(async (url: string) => {
    const response = await fetch(url)
    const blob = await response.blob()
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  }, [])

  const ctx = useMemo(
    () => ({
      files: files.map((item) => ({ ...item, id: item.id })),
      add,
      remove,
      clear,
      openFileDialog,
      fileInputRef: inputRef,
    }),
    [add, clear, files, openFileDialog, remove],
  )

  const handleSubmit: FormEventHandler<HTMLFormElement> = useCallback(
    async (event) => {
      event.preventDefault()

      const form = event.currentTarget
      const text = usingProvider
        ? (controller?.textInput.value ?? '')
        : (() => {
            const formData = new FormData(form)
            return (formData.get('message') as string) || ''
          })()

      if (status === 'streaming' || status === 'submitted' || !text.trim()) {
        return
      }

      if (!usingProvider) {
        form.reset()
      }

      const convertedFiles = await Promise.all(
        files.map(async ({ id, ...item }) => {
          if (item.url && item.url.startsWith('blob:')) {
            return { ...item, url: await convertBlobUrlToDataUrl(item.url) }
          }
          return item
        }),
      )

      await onSubmit({ text, files: convertedFiles }, event)

      clear()
      if (usingProvider) {
        controller?.textInput.clear()
      }
    },
    [
      clear,
      controller,
      convertBlobUrlToDataUrl,
      files,
      onSubmit,
      status,
      usingProvider,
    ],
  )

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={css({ display: 'none' })}
        ref={anchorRef}
      />
      <input
        accept={accept}
        aria-label="Upload files"
        className={css({ display: 'none' })}
        multiple={multiple}
        onChange={handleChange}
        ref={inputRef}
        title="Upload files"
        type="file"
      />
      <form
        className={cx(css({ width: 'full' }), className)}
        onSubmit={handleSubmit}
        {...props}
      >
        <InputGroup
          className={css({ overflow: 'hidden', background: 'background' })}
        >
          {children}
        </InputGroup>
      </form>
    </>
  )

  return usingProvider ? (
    inner
  ) : (
    <LocalAttachmentsContext.Provider value={ctx}>
      {inner}
    </LocalAttachmentsContext.Provider>
  )
}
