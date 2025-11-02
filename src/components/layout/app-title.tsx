import { Link } from '@tanstack/react-router'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { useTheme } from '@/context/theme-provider'

export function AppTitle() {
  const { setOpenMobile } = useSidebar()
  const { resolvedTheme } = useTheme()
  const logoSrc = resolvedTheme === 'dark'
    ? '/images/MORO-Logo-Dark.png'
    : '/images/MORO-Logo-Light.png'

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton
          size='lg'
          className='gap-0 py-0 hover:bg-transparent active:bg-transparent'
          asChild
        >
          <div className='flex items-center justify-center'>
            <Link
              to='/'
              onClick={() => setOpenMobile(false)}
              className='flex items-center justify-center'
            >
              <img
                src={logoSrc}
                alt='MORO GROUP'
                className='h-32 w-auto'
              />
            </Link>
            {/* <ToggleSidebar /> */}
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
