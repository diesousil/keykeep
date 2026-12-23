export class ApiError extends Error {
    constructor(
        public status: number,
        public body: unknown,
        message?: string
    ) {
        super(message ?? `Erro HTTP ${status}`);
        this.name = 'ApiError';
    }
}

export class ApiResponse<T> {
    constructor(
        public status: number,
        public data: T,
        public ok: boolean
    ) {
        this.status = status;
        this.data = data;
        this.ok = ok;
    }
}

export default class ApiClient {
    private baseUrl: string = process.env.NEXT_PUBLIC_API_URL ?? '';
    private useAuth: boolean = true;

    constructor(baseUrl?: string) {
        if (baseUrl) {
            this.baseUrl = baseUrl;
        }
    }

    protected setUseAuth(useAuth: boolean): void {
        this.useAuth = useAuth;
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {

        if (this.useAuth) {
            options.credentials = 'include';
        } else {
            this.setUseAuth(true);
        }

        const res = await fetch(`${this.baseUrl}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...options.headers,
            },
        });

        const raw = await res.text();
        let parsed: unknown = undefined;
        if (raw) {
            try {
                parsed = JSON.parse(raw);
            } catch {
                parsed = raw;
            }
        }

        /*
        if (!res.ok) {
            throw new ApiError(res.status, parsed);
        }
        */

        return new ApiResponse(res.status, parsed as T, res.ok);
    }

    get<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { ...options, method: 'GET' });
    }

    post<T, B = unknown>(
        endpoint: string,
        body: B,
        options?: RequestInit
    ): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(body),
        });
    }

    put<T, B = unknown>(endpoint: string, body: B, options?: RequestInit): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) });
    }

    patch<T, B = unknown>(endpoint: string, body: B, options?: RequestInit): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(body) });
    }

    delete<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { ...options, method: 'DELETE' });
    }
}