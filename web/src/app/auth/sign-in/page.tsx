import * as React from "react";
import { GuestGuard } from "@/features/authentication/components/guestGuard";
import { SignInForm } from "@/features/authentication/components/signInForm";

export default function Page(): React.JSX.Element {
	return (
		<GuestGuard>
			<SignInForm />
		</GuestGuard>
	);
}
