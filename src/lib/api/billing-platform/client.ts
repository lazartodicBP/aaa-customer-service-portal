import axios, { AxiosInstance, AxiosError } from 'axios';
import { BillingPlatformResponse } from '@/types/billing-platform.types';

class BillingPlatformClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.BILLING_PLATFORM_API_URL || 'https://api.billing-platform.example.com',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.BILLING_PLATFORM_API_KEY || '',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add any request transformations here
        console.log(`[BillingPlatform API] ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('[BillingPlatform API] Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        console.log(`[BillingPlatform API] Response:`, response.status);
        return response;
      },
      (error: AxiosError) => {
        console.error('[BillingPlatform API] Response error:', error.response?.status);
        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: AxiosError): Error {
    if (error.response) {
      // Server responded with error
      const data = error.response.data as any;
      return new Error(data?.message || `BillingPlatform API error: ${error.response.status}`);
    } else if (error.request) {
      // Request made but no response
      return new Error('No response from BillingPlatform API');
    } else {
      // Request setup error
      return new Error('Failed to make request to BillingPlatform API');
    }
  }

  // Generic request methods
  async get<T>(endpoint: string, params?: any): Promise<BillingPlatformResponse<T>> {
    const response = await this.client.get<BillingPlatformResponse<T>>(endpoint, { params });
    return response.data;
  }

  async post<T>(endpoint: string, data?: any): Promise<BillingPlatformResponse<T>> {
    const response = await this.client.post<BillingPlatformResponse<T>>(endpoint, data);
    return response.data;
  }

  async put<T>(endpoint: string, data?: any): Promise<BillingPlatformResponse<T>> {
    const response = await this.client.put<BillingPlatformResponse<T>>(endpoint, data);
    return response.data;
  }

  async patch<T>(endpoint: string, data?: any): Promise<BillingPlatformResponse<T>> {
    const response = await this.client.patch<BillingPlatformResponse<T>>(endpoint, data);
    return response.data;
  }

  async delete<T>(endpoint: string): Promise<BillingPlatformResponse<T>> {
    const response = await this.client.delete<BillingPlatformResponse<T>>(endpoint);
    return response.data;
  }
}

export const billingPlatformClient = new BillingPlatformClient();