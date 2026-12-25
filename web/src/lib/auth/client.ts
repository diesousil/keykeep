"use client";

import type { User } from "@/types/user";
import { apiClient } from "@/lib/apiClient";

export interface SignInWithOAuthParams {
	provider: "google" | "discord";
}

export interface SignInWithPasswordParams {
	email: string;
	password: string;
}

export interface ResetPasswordParams {
	email: string;
}

export interface UpdatePasswordParams {
	token: string;
	email: string;
	password: string;
	password_confirmation: string;
}

class AuthClient {

	async signInWithOAuth(_: SignInWithOAuthParams): Promise<{ error?: string }> {
		return { error: "Social authentication not implemented" };
	}

	async signInWithPassword(params: SignInWithPasswordParams): Promise<{ error?: string }> {
		const response = await apiClient.post("/login", {
			email: params.email,
			password: params.password,
		});

		if (!response.ok) {
			const errorData = response.data as { message?: string; errors?: Record<string, string[]> };
			if (errorData?.errors) {
				const firstError = Object.values(errorData.errors)[0]?.[0];
				return { error: firstError || "Invalid credentials" };
			}
			return { error: errorData?.message || "Invalid credentials" };
		}

		return {};
	}

	async resetPassword(params: ResetPasswordParams): Promise<{ error?: string }> {
		const response = await apiClient.post("/password/forgot", {
			email: params.email,
		});

		if (!response.ok) {
			const errorData = response.data as { message?: string; errors?: Record<string, string[]> };
			if (errorData?.errors) {
				const firstError = Object.values(errorData.errors)[0]?.[0];
				return { error: firstError || "Failed to send reset link" };
			}
			return { error: errorData?.message || "Failed to send reset link" };
		}

		return {};
	}

	async updatePassword(params: UpdatePasswordParams): Promise<{ error?: string }> {
		const response = await apiClient.post("/password/reset", {
			token: params.token,
			email: params.email,
			password: params.password,
			password_confirmation: params.password_confirmation,
		});

		if (!response.ok) {
			const errorData = response.data as { message?: string; errors?: Record<string, string[]> };
			if (errorData?.errors) {
				const firstError = Object.values(errorData.errors)[0]?.[0];
				return { error: firstError || "Failed to reset password" };
			}
			return { error: errorData?.message || "Failed to reset password" };
		}

		return {};
	}

	async getUser(): Promise<{ data?: User | null; error?: string }> {
		const response = await apiClient.get("/me");

		if (!response.ok) {
			return { data: null };
		}

		const userData = response.data as { user?: User };
		return { data: userData?.user ?? null };
	}

	async signOut(): Promise<{ error?: string }> {
		const response = await apiClient.post("/logout", {});

		if (!response.ok) {
			const errorData = response.data as { message?: string };
			return { error: errorData?.message || "Logout failed" };
		}

		return {};
	}
}

export const authClient = new AuthClient();
