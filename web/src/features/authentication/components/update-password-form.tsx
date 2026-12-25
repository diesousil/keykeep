"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import Link from "@mui/material/Link";
import OutlinedInput from "@mui/material/OutlinedInput";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Controller, useForm } from "react-hook-form";
import { z as zod } from "zod";

import { paths } from "@/paths";
import { authClient } from "@/lib/auth/client";

const schema = zod
	.object({
		password: zod.string().min(6, { message: "Password should be at least 6 characters" }),
		password_confirmation: zod.string().min(6, { message: "Password confirmation should be at least 6 characters" }),
	})
	.refine((data) => data.password === data.password_confirmation, {
		message: "Passwords do not match",
		path: ["password_confirmation"],
	});

type Values = zod.infer<typeof schema>;

const defaultValues = { password: "", password_confirmation: "" } satisfies Values;

export function UpdatePasswordForm(): React.JSX.Element {
	const searchParams = useSearchParams();
	const token = searchParams.get("token");
	const email = searchParams.get("email");

	const router = useRouter();

	const [isPending, setIsPending] = React.useState<boolean>(false);

	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm<Values>({ defaultValues, resolver: zodResolver(schema) });

	const onSubmit = React.useCallback(
		async (values: Values): Promise<void> => {
			if (!token || !email) {
				setError("root", { type: "server", message: "Invalid reset link" });
				return;
			}

			setIsPending(true);

			const { error } = await authClient.updatePassword({
				token,
				email,
				password: values.password,
				password_confirmation: values.password_confirmation,
			});

			if (error) {
				setError("root", { type: "server", message: error });
				setIsPending(false);
				return;
			}

			setIsPending(false);

			// Redirect to sign in page after successful password reset
			router.push(paths.auth.signIn);
		},
		[email, token, router, setError]
	);

	if (!token || !email) {
		return (
			<Stack spacing={3}>
				<Alert color="error">Invalid or expired reset link</Alert>
				<Link component="a" href={paths.auth.resetPassword} underline="hover">
					Request a new reset link
				</Link>
			</Stack>
		);
	}

	return (
		<Stack spacing={3}>
			<Stack spacing={1}>
				<Typography variant="h5">Reset password</Typography>
				<Typography color="text.secondary" variant="body2">
					Enter your new password below
				</Typography>
			</Stack>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Stack spacing={2}>
					<Controller
						control={control}
						name="password"
						render={({ field }) => (
							<FormControl error={Boolean(errors.password)}>
								<InputLabel>New password</InputLabel>
								<OutlinedInput {...field} label="New password" type="password" />
								{errors.password ? <FormHelperText>{errors.password.message}</FormHelperText> : null}
							</FormControl>
						)}
					/>
					<Controller
						control={control}
						name="password_confirmation"
						render={({ field }) => (
							<FormControl error={Boolean(errors.password_confirmation)}>
								<InputLabel>Confirm new password</InputLabel>
								<OutlinedInput {...field} label="Confirm new password" type="password" />
								{errors.password_confirmation ? (
									<FormHelperText>{errors.password_confirmation.message}</FormHelperText>
								) : null}
							</FormControl>
						)}
					/>
					{errors.root ? <Alert color="error">{errors.root.message}</Alert> : null}
					<Button disabled={isPending} type="submit" variant="contained">
						Reset password
					</Button>
				</Stack>
			</form>
			<Typography color="text.secondary" variant="body2">
				<Link component="a" href={paths.auth.signIn} underline="hover">
					Back to sign in
				</Link>
			</Typography>
		</Stack>
	);
}
