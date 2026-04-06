import type { ReactNode } from 'react'
import reactElementToJSXString from 'react-element-to-jsx-string'

import type { SystemStyleObject } from '@msaspence/styled-system/types'

import { Code } from './Code.tsx'

export function JsxCode({
  children,
  className,
}: {
  children: ReactNode | (() => ReactNode) | string
  className?: SystemStyleObject
}) {
  if (typeof children === 'string')
    return <Code className={className}>{children.trim()}</Code>
  if (typeof children === 'function') {
    return <Code className={className}>{children.toString()}</Code>
  }
  return (
    <Code className={className} language="tsx">
      {reactElementToJSXString(children, {
        showFunctions: true,
        functionValue: (fn) => fn.toString(),
        useBooleanShorthandSyntax: false,
      })}
    </Code>
  )
}
