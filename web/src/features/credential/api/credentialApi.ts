import ApiClient, { ApiResponse } from "@/lib/apiClient";
import CredentialsResponse from "../types/response/credentialsResponse";
import CredentialResponse from "../types/response/credentialResponse";
import CreateCredentialRequest from "../types/request/createCredentialRequest";
import EditCredentialRequest from "../types/request/editCredentialRequest";
import GetPasswordResponse from "../types/response/getPasswordResponse";
import setPasswordRequest from "../types/request/setPasswordRequest";

class CredentialApi extends ApiClient {
	constructor() {
		super();
	}

	async list(params?: Record<string, string | number>): Promise<ApiResponse<CredentialsResponse>> {
		const queryString = params ? "?" + new URLSearchParams(params as Record<string, string>).toString() : "";
		return await this.get<CredentialsResponse>(`/credential${queryString}`);
	}

	async search(searchTerms: string, params?: Record<string, string | number>): Promise<ApiResponse<CredentialsResponse>> {
		const queryString = params ? "?" + new URLSearchParams(params as Record<string, string>).toString() : "";
		return await this.get<CredentialsResponse>(`/credential/search/${encodeURIComponent(searchTerms)}${queryString}`);
	}

	async show(id: string): Promise<ApiResponse<CredentialResponse>> {
		return await this.get<CredentialResponse>(`/credential/${id}`);
	}

	async create(data: CreateCredentialRequest): Promise<ApiResponse<CredentialResponse>> {
		return await this.post<CredentialResponse>("/credential", data);
	}

	async edit(id: string, data: EditCredentialRequest): Promise<ApiResponse<CredentialResponse>> {
		return await this.patch<CredentialResponse>(`/credential/${id}`, data);
	}

	async remove(id: string): Promise<ApiResponse<CredentialResponse>> {
		return await this.delete<CredentialResponse>(`/credential/${id}`);
	}

	async getPassword(id: string): Promise<ApiResponse<GetPasswordResponse>> {
		return await this.get<GetPasswordResponse>(`/credential/password/${id}`);
	}

	async setPassword(id: string, data: setPasswordRequest) {
		return await this.patch<CredentialResponse>(`/credential/password/${id}`, data);
	}
}

export const credentialApi = new CredentialApi();
