import ApiClient, { ApiResponse } from '@/lib/apiClient';
import { CredentialTag } from '@/features/credential/types/credential';

interface TagsResponse {
  success: boolean;
  data: CredentialTag[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

interface TagResponse {
  success: boolean;
  data: CredentialTag;
}

class TagApi extends ApiClient {
  constructor() {
    super();
  }

  list(params?: Record<string, string | number>) {
    const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return this.get<TagsResponse>(`/api/tags${queryString}`);
  }

  search(searchTerms: string, params?: Record<string, string | number>) {
    const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
    return this.get<TagsResponse>(`/api/tags/search/${encodeURIComponent(searchTerms)}${queryString}`);
  }

  show(id: string) {
    return this.get<TagResponse>(`/api/tags/${id}`);
  }

  create(data: { name: string; description?: string }) {
    return this.post<TagResponse>('/api/tags', data);
  }

  edit(id: string, data: { name?: string; description?: string }) {
    return this.patch<TagResponse>(`/api/tags/${id}`, data);
  }

  remove(id: string): Promise<ApiResponse<TagResponse>> {
    return this.delete<TagResponse>(`/api/tags/${id}`);
  }
}

export const tagApi = new TagApi();