import * as React from "react";
import type { Metadata } from "next";
import Layout from "@/app/auth/layout";
import { LogoutEffect } from "@/features/authentication/components/logoutEffect";

import { config } from "@/config";

export const metadata = { title: `Sign Out | Auth | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
	return <LogoutEffect />;
}
