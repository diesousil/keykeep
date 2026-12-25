import type { Icon } from "@phosphor-icons/react/dist/lib/types";
import { ChartPieIcon } from "@phosphor-icons/react/dist/ssr/ChartPie";
import { Hash } from "@phosphor-icons/react/dist/ssr/Hash";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";

export const navIcons = {
	hash: Hash,
	"chart-pie": ChartPieIcon,
	user: UserIcon,
	users: UsersIcon,
} as Record<string, Icon>;
