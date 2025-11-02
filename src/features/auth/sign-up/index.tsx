import { Link } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AuthLayout } from '../auth-layout'
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  return (
    <AuthLayout>
      <Card className='gap-4'>
        <CardHeader>
          <CardTitle className='text-lg tracking-tight'>إنشاء حساب</CardTitle>
          <CardDescription>
            أدخل بريدك الإلكتروني وكلمة المرور لإنشاء حساب. <br />
            هل لديك حساب بالفعل؟{' '}
            <Link
              to='/sign-in'
              className='hover:text-primary underline underline-offset-4'
            >
              تسجيل الدخول
            </Link>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignUpForm />
        </CardContent>
        <CardFooter>
          <p className='text-muted-foreground px-8 text-center text-sm'>
            بإنشاء حساب، فإنك توافق على{' '}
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
