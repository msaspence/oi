import { StrictMode } from 'react'
import * as ReactDOM from 'react-dom/client'

import {
  ContextProvider,
  initializeBetterStack,
} from '@msaspence/client-context'

import { App } from './App.tsx'

import '@msaspence/pumps/fonts.css'
import '@msaspence/styled-system/styles.css'
import './index.css'

initializeBetterStack()

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <StrictMode>
    <ContextProvider package="@msaspence/webapp">
      <App />
    </ContextProvider>
  </StrictMode>,
)
