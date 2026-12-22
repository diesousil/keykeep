import ApiClient from "@/lib/apiClient";
import User from "@/features/authentication/types/user";
import SignInResponse from "@/features/authentication/types/signInResponse";
import SignOutResponse from "@/features/authentication/types/signOutResponse";

export interface SignInWithPasswordParams {
    email: string;
    password: string;
}

class AuthenticationApi extends ApiClient {
    constructor() {
        super();
    }

    getCurrentUser() {
        return this.get<User>('/me');
    }

    signInWithPassword(body: SignInWithPasswordParams) {
        return this.post<SignInResponse>('/access/login', body);
    }

    signOut() {
        return this.post<SignOutResponse>('/access/logout', {});
    }
}

export const authenticationApi = new AuthenticationApi();