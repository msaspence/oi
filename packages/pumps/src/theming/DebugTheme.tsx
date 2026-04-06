import { type ComponentProps, createContext, useContext } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { InvertTheme } from './InvertTheme.tsx'

const DebugContext = createContext(false)

export function DebugTheme({
  className,
  ...props
}: ComponentProps<typeof InvertTheme>) {
  const debug = useContext(DebugContext)
  return (
    <DebugContext.Provider value={true}>
      <InvertTheme
        className={cx(className, css({ fontFamily: 'Courier Prime' }))}
        enabled={!debug}
        {...props}
      />
    </DebugContext.Provider>
  )
}
