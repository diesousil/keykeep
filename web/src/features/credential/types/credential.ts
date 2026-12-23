export interface CredentialTag {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Credential {
  id: string;
  title: string;
  description: string | null;
  url: string | null;
  username: string | null;
  observations: string | null;
  tags?: CredentialTag[];
  created_at?: string;
  updated_at?: string;
}

export interface CredentialsResponse {
  success: boolean;
  data: Credential[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface CredentialResponse {
  success: boolean;
  data: Credential | string;
}

export interface CreateCredentialParams {
  title: string;
  description?: string;
  url?: string;
  username?: string;
  password: string;
  observations?: string;
  tags?: string[];
}

export interface EditCredentialParams {
  title?: string;
  description?: string;
  url?: string;
  username?: string;
  observations?: string;
  tags?: string[];
}

export interface SetPasswordParams {
  password: string;
}