import { ApiResponse } from '@/types/api';
import { Product, ProductsResponse, ProductFilters, addBackwardCompatibility, addBackwardCompatibilityToArray } from './productService';

const BASE_URL = 'https://brandbackend.onrender.com/api/v1';

const getHeaders = (isMultipart = false): HeadersInit => {
  const headers: HeadersInit = {
    'Accept': 'application/json',
  };
  
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
};

export interface AdminProductsResponse extends ProductsResponse {
  counts: {
    pending: number;
    active: number;
    rejected: number;
    total: number;
  };
}

export const adminProductService = {
  async getAllProductsForAdmin(filters: ProductFilters & { status?: string } = {}): Promise<AdminProductsResponse> {
    try {
      const params = new URLSearchParams();
      
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.status) params.append('status', filters.status);
      if (filters.category) params.append('category', filters.category);
      if (filters.search) params.append('search', filters.search);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      
      const response = await fetch(`${BASE_URL}/product/admin/all-products${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<AdminProductsResponse> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return {
        ...result.data,
        products: addBackwardCompatibilityToArray(result.data.products),
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async approveProduct(id: string): Promise<Product> {
    try {
      const response = await fetch(`${BASE_URL}/product/admin/${id}/approve`, {
        method: 'PATCH',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<Product> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async rejectProduct(id: string, reason?: string): Promise<Product> {
    try {
      const response = await fetch(`${BASE_URL}/product/admin/${id}/reject`, {
        method: 'PATCH',
        headers: getHeaders(),
        credentials: 'include',
        body: reason ? JSON.stringify({ reason }) : undefined,
      });

      const result: ApiResponse<Product> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },
};
