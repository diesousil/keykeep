import ApiClient from '@/lib/apiClient';
import { ApiResponse } from '@/lib/apiClient';
import {
  Credential,
  CredentialsResponse,
  CredentialResponse,
  CreateCredentialParams,
  EditCredentialParams,
  SetPasswordParams,
} from '@/features/credential/types/credential';

class CredentialApi extends ApiClient {
  constructor() {
    super();
  }

  list(params?: Record<string, string | number>) {
    const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return this.get<CredentialsResponse>(`/credential${queryString}`);
  }

  search(searchTerms: string, params?: Record<string, string | number>) {
    const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return this.get<CredentialsResponse>(`/credential/search/${encodeURIComponent(searchTerms)}${queryString}`);
  }

  show(id: string) {
    return this.get<CredentialResponse>(`/credential/${id}`);
  }

  create(data: CreateCredentialParams) {
    return this.post<CredentialResponse>('/credential', data);
  }

  edit(id: string, data: EditCredentialParams) {
    return this.patch<CredentialResponse>(`/credential/${id}`, data);
  }

  remove(id: string): Promise<ApiResponse<CredentialResponse>> {
    return this.delete<CredentialResponse>(`/credential/${id}`);
  }

  getPassword(id: string) {
    return this.get<CredentialResponse>(`/credential/password/${id}`);
  }

  setPassword(id: string, data: SetPasswordParams) {
    return this.patch<CredentialResponse>(`/credential/password/${id}`, data);
  }
}

export const credentialApi = new CredentialApi();