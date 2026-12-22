import type { Icon } from '@phosphor-icons/react/dist/lib/types';
import { Hash } from '@phosphor-icons/react/dist/ssr/Hash';
import { ChartPieIcon } from '@phosphor-icons/react/dist/ssr/ChartPie';
import { UserIcon } from '@phosphor-icons/react/dist/ssr/User';
import { UsersIcon } from '@phosphor-icons/react/dist/ssr/Users';

export const navIcons = {
  'hash': Hash,
  'chart-pie': ChartPieIcon,
  user: UserIcon,
  users: UsersIcon,
} as Record<string, Icon>;
