"use client";

import * as React from "react";
import type { Metadata } from "next";
import { GuestGuard } from "@/features/authentication/components/guestGuard";
import { SignUpForm } from "@/features/authentication/components/signUpForm";

import { config } from "@/config";

export default function Page(): React.JSX.Element {
	return (
		<GuestGuard>
			<SignUpForm />
		</GuestGuard>
	);
}
