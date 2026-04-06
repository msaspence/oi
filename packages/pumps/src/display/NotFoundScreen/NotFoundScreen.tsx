import { Button } from '../../controls/Button/Button.tsx'
import { InfoScreen } from '../../InfoScreen.tsx'

export interface NotFoundScreenProps {
  /** The path to navigate to when clicking the homepage button */
  navigateToPath?: string | false
  /** The text for the homepage button */
  navigateToText?: string
  /** Custom title for the 404 page */
  title?: string
  /** Custom description text */
  description?: string
}

export function NotFoundScreen({
  navigateToPath = '/',
  navigateToText = 'Go to homepage',
  title = 'Page Not Found',
  description = "Sorry, there's nothing here. Double check your URL and try again.",
}: NotFoundScreenProps) {
  return (
    <InfoScreen description={description} title={title}>
      {navigateToPath && (
        <Button to={navigateToPath} variant="solid">
          {navigateToText}
        </Button>
      )}
    </InfoScreen>
  )
}
