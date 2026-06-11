import type { HttpMethod } from '@/types/api.types';

type RequestOptions = {
    skipQueue?: boolean;
    suppressErrorStatuses?: number[];
    skipNotificationSync?: boolean;
};

/**
 * Custom Error class for API errors
 */
export class ApiRequestError extends Error {
    public status: number;
    public data?: any;

    constructor(message: string, status: number, data?: any) {
        super(message);
        this.name = 'ApiRequestError';
        this.status = status;
        this.data = data;
    }
}

/**
 * MOCK API Client
 * Backend has been completely decoupled. This client returns mock/dummy data
 * and never makes actual HTTP requests, allowing the UI to function in standalone mode.
 */
class ApiClient {
    public onUnauthorized: (() => void) | null = null;

    constructor() {}

    private async mockResponse<T>(endpoint: string, method: HttpMethod): Promise<T> {
        console.log(`[MOCK API] ${method} ${endpoint}`);
        
        // Return simulated success response
        // For GET requests, usually return empty arrays or objects to prevent errors
        if (method === 'GET') {
            // Mock specifically for user session verification so it stays logged in
            if (endpoint.startsWith('api/users/')) {
                return { id: 1, name: 'Admin', role: 'admin' } as any;
            }
            
            // Default GET mock: return an empty array or structure
            return [] as unknown as T;
        }

        // For login, return mock tokens
        if (endpoint === 'api/login' || endpoint === 'api/register') {
            return {
                user: { id: 1, name: 'Admin', role: 'admin' },
                token: 'mock-token'
            } as any;
        }

        // For POST, PUT, DELETE, PATCH return empty success
        return {} as T;
    }

    public get<T>(endpoint: string, headers?: HeadersInit, options?: RequestOptions): Promise<T> {
        return this.mockResponse<T>(endpoint, 'GET');
    }

    public post<T>(endpoint: string, body: any, headers?: HeadersInit, options?: RequestOptions): Promise<T> {
        return this.mockResponse<T>(endpoint, 'POST');
    }

    public put<T>(endpoint: string, body: any, headers?: HeadersInit, options?: RequestOptions): Promise<T> {
        return this.mockResponse<T>(endpoint, 'PUT');
    }

    public delete<T>(endpoint: string, body?: any, headers?: HeadersInit, options?: RequestOptions): Promise<T> {
        return this.mockResponse<T>(endpoint, 'DELETE');
    }

    public patch<T>(endpoint: string, body: any, headers?: HeadersInit, options?: RequestOptions): Promise<T> {
        return this.mockResponse<T>(endpoint, 'PATCH');
    }
}

// Export singleton instance
export const api = new ApiClient();
