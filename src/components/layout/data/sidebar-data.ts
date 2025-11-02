import {
  LayoutDashboard,
  Monitor,
  Bell,
  Palette,
  Settings,
  Wrench,
  UserCog,
  ShieldCheck,
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
  Banknote,
  CreditCard,
  Landmark,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'MORO',
      logo: Command,
      plan: 'Vite + ShadcnUI',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      title: 'الرئيسية',
      items: [
        {
          title: 'لوحة التحكم',
          url: '/',
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: 'العمليات',
      items: [
        {
          title: 'حوالات SWIFT',
          url: '/swift-transfers',
          icon: Landmark,
        },
        // {
        //   title: 'tasks',
        //   url: '/tasks',
        //   icon: ListTodo,
        // },
        {
          title: 'حوالات RMB',
          url: '/rmb-transfers',
          icon: CreditCard,
        },
        {
          title: 'إستلام/تسليم',
          url: '/receive-deliver',
          icon: Banknote,
        },
        // {
        //   title: 'الدردشة',
        //   url: '/chats',
        //   badge: '3',
        //   icon: MessagesSquare,
        // },
        // {
        //   title: 'المستخدمون',
        //   url: '/users',
        //   icon: Users,
        // },
        // {
        //   title: 'محمي بواسطة Clerk',
        //   icon: ClerkLogo,
        //   items: [
        //     {
        //       title: 'تسجيل الدخول',
        //       url: '/clerk/sign-in',
        //     },
        //     {
        //       title: 'إنشاء حساب',
        //       url: '/clerk/sign-up',
        //     },
        //     {
        //       title: 'إدارة المستخدمين',
        //       url: '/clerk/user-management',
        //     },
        //   ],
        // },
      ],
    },
    {
      title: 'الصفحات',
      items: [
        {
          title: 'تسجيل الدخول',
          url: '/sign-in',
          icon: ShieldCheck,
        },
        {
          title: 'الإعدادات',
          icon: Settings,
          items: [
            {
              title: 'الملف الشخصي',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'الحساب',
              url: '/settings/account',
              icon: Wrench,
            },
            {
              title: 'المظهر',
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              title: 'الإشعارات',
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              title: 'العرض',
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
        // {
        //   title: 'المصادقة',
        //   icon: ShieldCheck,
        //   items: [
        //     {
        //       title: 'تسجيل الدخول',
        //       url: '/sign-in',
        //     },
        //     {
        //       title: 'تسجيل الدخول (عمودان)',
        //       url: '/sign-in-2',
        //     },
        //     {
        //       title: 'إنشاء حساب',
        //       url: '/sign-up',
        //     },
        //     {
        //       title: 'نسيت كلمة المرور',
        //       url: '/forgot-password',
        //     },
        //     {
        //       title: 'رمز التحقق',
        //       url: '/otp',
        //     },
        //   ],
        // },
        // {
        //   title: 'الأخطاء',
        //   icon: Bug,
        //   items: [
        //     {
        //       title: 'غير مصرح',
        //       url: '/errors/unauthorized',
        //       icon: Lock,
        //     },
        //     {
        //       title: 'محظور',
        //       url: '/errors/forbidden',
        //       icon: UserX,
        //     },
        //     {
        //       title: 'غير موجود',
        //       url: '/errors/not-found',
        //       icon: FileX,
        //     },
        //     {
        //       title: 'خطأ في الخادم الداخلي',
        //       url: '/errors/internal-server-error',
        //       icon: ServerOff,
        //     },
        //     {
        //       title: 'صيانة',
        //       url: '/errors/maintenance-error',
        //       icon: Construction,
        //     },
        //   ],
        // },
      ],
    },
    // {
    //   title: 'أخرى',
    //   items: [
    //     {
    //       title: 'الإعدادات',
    //       icon: Settings,
    //       items: [
    //         {
    //           title: 'الملف الشخصي',
    //           url: '/settings',
    //           icon: UserCog,
    //         },
    //         {
    //           title: 'الحساب',
    //           url: '/settings/account',
    //           icon: Wrench,
    //         },
    //         {
    //           title: 'المظهر',
    //           url: '/settings/appearance',
    //           icon: Palette,
    //         },
    //         {
    //           title: 'الإشعارات',
    //           url: '/settings/notifications',
    //           icon: Bell,
    //         },
    //         {
    //           title: 'العرض',
    //           url: '/settings/display',
    //           icon: Monitor,
    //         },
    //       ],
    //     },
    //     {
    //       title: 'مركز المساعدة',
    //       url: '/help-center',
    //       icon: HelpCircle,
    //     },
    //   ],
    // },
  ],
}
