import { ContentSection } from '../components/content-section'
import { NotificationsForm } from './notifications-form'

export function SettingsNotifications() {
  return (
    <ContentSection title='الإشعارات' desc='قم بتكوين طريقة استلام الإشعارات.'>
      <NotificationsForm />
    </ContentSection>
  )
}
