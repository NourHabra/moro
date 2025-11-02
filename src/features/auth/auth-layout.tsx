import { useTheme } from '@/context/theme-provider'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { resolvedTheme } = useTheme()
  const logoSrc = resolvedTheme === 'dark'
    ? '/images/MORO-Logo-Dark.png'
    : '/images/MORO-Logo-Light.png'

  return (
    <div className='container grid h-svh max-w-none items-center justify-center'>
      <div className='mx-auto flex w-full flex-col justify-center space-y-2 py-8 sm:w-[480px] sm:p-8'>
        <div className='mb-4 flex items-center justify-center'>
          <img
            src={logoSrc}
            alt='MORO GROUP'
            className='h-64 w-auto object-contain'
          />
        </div>
        {children}
      </div>
    </div>
  )
}
