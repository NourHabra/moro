import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Circle,
  CheckCircle,
  AlertCircle,
  Timer,
  HelpCircle,
  CircleOff,
} from 'lucide-react'

export const labels = [
  {
    value: 'bug',
    label: 'خطأ',
  },
  {
    value: 'feature',
    label: 'ميزة',
  },
  {
    value: 'documentation',
    label: 'توثيق',
  },
]

export const statuses = [
  {
    label: 'قائمة الانتظار',
    value: 'backlog' as const,
    icon: HelpCircle,
  },
  {
    label: 'مهام',
    value: 'todo' as const,
    icon: Circle,
  },
  {
    label: 'قيد التنفيذ',
    value: 'in progress' as const,
    icon: Timer,
  },
  {
    label: 'مكتملة',
    value: 'done' as const,
    icon: CheckCircle,
  },
  {
    label: 'ملغاة',
    value: 'canceled' as const,
    icon: CircleOff,
  },
]

export const priorities = [
  {
    label: 'منخفضة',
    value: 'low' as const,
    icon: ArrowDown,
  },
  {
    label: 'متوسطة',
    value: 'medium' as const,
    icon: ArrowRight,
  },
  {
    label: 'عالية',
    value: 'high' as const,
    icon: ArrowUp,
  },
  {
    label: 'حرجة',
    value: 'critical' as const,
    icon: AlertCircle,
  },
]
