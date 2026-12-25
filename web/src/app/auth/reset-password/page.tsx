"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { GuestGuard } from "@/features/authentication/components/guestGuard";
import { ResetPasswordForm } from "@/features/authentication/components/resetPasswordForm";
import { UpdatePasswordForm } from "@/features/authentication/components/update-password-form";

export default function Page(): React.JSX.Element {
	const searchParams = useSearchParams();
	const token = searchParams.get("token");
	const email = searchParams.get("email");

	return <GuestGuard>{token && email ? <UpdatePasswordForm /> : <ResetPasswordForm />}</GuestGuard>;
}
