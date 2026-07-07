import {
  BadgeCheck,
  BookText,
  FileSearch,
  GraduationCap,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react'

export const dsIcons = {
  police: Shield,
  investigation: FileSearch,
  document: BookText,
  user: User,
  course: GraduationCap,
  settings: BadgeCheck,
  security: ShieldCheck,
}

export type DsIconName = keyof typeof dsIcons
