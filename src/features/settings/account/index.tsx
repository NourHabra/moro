import { ContentSection } from '../components/content-section'
import { AccountForm } from './account-form'

export function SettingsAccount() {
  return (
    <ContentSection
      title='الحساب'
      desc='قم بتحديث إعدادات حسابك. قم بتعيين لغتك المفضلة والمنطقة الزمنية.'
    >
      <AccountForm />
    </ContentSection>
  )
}
