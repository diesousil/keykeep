import type { NavItemConfig } from '@/types/nav';
import { paths } from '@/paths';

export const navItems = [
  { key: 'dashboard', title: 'Dashboard', href: paths.dashboard.overview, icon: 'chart-pie' },
  { key: 'credentials', title: 'Credentials', href: paths.credentials.list, icon: 'hash' },
] satisfies NavItemConfig[];
