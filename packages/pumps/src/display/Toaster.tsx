import {
  CircleAlertIcon,
  CircleCheckIcon,
  CircleXIcon,
  InfoIcon,
} from 'lucide-react'
import { Toaster as SonnerToaster } from 'sonner'

import { useTheme } from '@msaspence/client-context'
import { css } from '@msaspence/styled-system/css'

import { LoadingSpinner } from '../states/LoadingSpinner/LoadingSpinner.tsx'

export { toast } from 'sonner'

export function Toaster() {
  const { theme } = useTheme()
  return (
    <SonnerToaster
      icons={{
        success: <CircleCheckIcon />,
        info: <InfoIcon />,
        warning: <CircleAlertIcon />,
        error: <CircleXIcon />,
        loading: <LoadingSpinner />,
      }}
      theme={theme}
      toastOptions={{
        classNames: {
          toast: css({
            '--toast-icon-margin-end': 0,
            '--toast-icon-margin-start': 0,
          }),
          icon: css({
            '& > svg': { width: 4, height: 4 },
            '&&': { marginRight: 0, marginLeft: 0 },
          }),
        },
      }}
    />
  )
}
