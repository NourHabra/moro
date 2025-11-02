import { useSearch } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AuthLayout } from '../auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { redirect } = useSearch({ from: '/(auth)/sign-in' })

  return (
    <AuthLayout>
      <Card className='gap-4'>
        <CardHeader>
          <CardTitle className='text-lg tracking-tight'>تسجيل الدخول</CardTitle>
          <CardDescription>
            أدخل بريدك الإلكتروني وكلمة المرور أدناه <br />
            لتسجيل الدخول إلى حسابك
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UserAuthForm redirectTo={redirect} />
        </CardContent>
        <CardFooter>
          <p className='text-muted-foreground px-8 text-center text-sm'>
            بالنقر على تسجيل الدخول، فإنك توافق على{' '}
            <a
              href='/terms'
              className='hover:text-primary underline underline-offset-4'
            >
              شروط الخدمة
            </a>{' '}
            و{' '}
            <a
              href='/privacy'
              className='hover:text-primary underline underline-offset-4'
            >
              سياسة الخصوصية
            </a>
            .
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
