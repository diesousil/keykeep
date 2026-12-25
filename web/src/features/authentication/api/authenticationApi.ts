import User from "@/features/authentication/types/dto/user";

import ApiClient from "@/lib/apiClient";
import SignInWithPasswordRequest from "../types/request/signInWithPasswordRequest";
import SignInResponse from "@/features/authentication/types/response/signInResponse";
import SignUpRequest from "../types/request/signUpRequest";
import SignUpResponse from "../types/response/signUpResponse";
import SignOutResponse from "@/features/authentication/types/response/signOutResponse";


class AuthenticationApi extends ApiClient {
	constructor() {
		super();
	}

	getCurrentUser() {
		return this.get<User>("/me");
	}

	signInWithPassword(body: SignInWithPasswordRequest) {
		return this.post<SignInResponse>("/access/login", body);
	}

	signOut() {
		return this.post<SignOutResponse>("/access/logout", {});
	}

	signUp(body: SignUpRequest) {
		return this.post<SignUpResponse>("/access/register", body);

	}
}

export const authenticationApi = new AuthenticationApi();
