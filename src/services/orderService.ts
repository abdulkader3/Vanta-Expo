import { ApiResponse } from '@/types/api';

const BASE_URL = 'https://brandbackend.onrender.com/api/v1';

export interface OrderCustomer {
  _id: string;
  phone: string;
  name: string;
  address: string;
}

export interface OrderProduct {
  _id: string;
  productName: string;
  description?: string;
  price: number;
  productImage: string;
  category: string;
  brand?: string;
  stock: number;
  images?: string[];
  sizes?: { name: string; stock: number }[];
}

export interface Order {
  _id: string;
  id?: string;
  customerId: OrderCustomer;
  productId: OrderProduct;
  name: string;
  mobile: string;
  address: string;
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  size?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrdersResponse {
  orders: Order[];
  totalOrders: number;
  limit: number;
  page: number;
  totalPages: number;
  counts: {
    Pending: number;
    Confirmed: number;
    Processing: number;
    Shipped: number;
    Delivered: number;
    Cancelled: number;
    total: number;
  };
}

export interface CustomerOrdersResponse {
  orders: Order[];
  totalOrders: number;
  limit: number;
  page: number;
  totalPages: number;
}

export interface CreateOrderRequest {
  productId: string;
  name: string;
  mobile: string;
  address: string;
  size?: string;
}

export interface CreateOrderResponse {
  order: Order;
  customer: OrderCustomer;
  accessToken: string;
  refreshToken: string;
}

export interface TrackOrderRequest {
  orderId: string;
  mobile: string;
}

export interface GuestLoginRequest {
  mobile: string;
}

export interface GuestLoginResponse {
  customer: OrderCustomer;
  orders: Order[];
  totalOrders: number;
  accessToken: string;
  refreshToken: string;
}

const getHeaders = (isMultipart = false): HeadersInit => {
  const headers: HeadersInit = {
    'Accept': 'application/json',
  };
  
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  
  return headers;
};

const addOrderBackwardCompatibility = (order: Order): Order => {
  return {
    ...order,
    id: order._id,
  };
};

const addOrderBackwardCompatibilityToArray = (orders: Order[] | undefined): Order[] => {
  if (!orders || !Array.isArray(orders)) {
    return [];
  }
  return orders.map(addOrderBackwardCompatibility);
};

export const orderService = {
  async getAllOrders(filters: { page?: number; limit?: number; status?: string; sortBy?: string; sortOrder?: string } = {}): Promise<OrdersResponse> {
    try {
      const params = new URLSearchParams();
      
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.status) params.append('status', filters.status);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      
      const response = await fetch(`${BASE_URL}/orders/admin/all-orders${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      const orders = result.data?.orders || [];
      
      return {
        orders: addOrderBackwardCompatibilityToArray(orders),
        totalOrders: result.data?.totalOrders || orders.length,
        limit: filters.limit || 10,
        page: filters.page || 1,
        totalPages: result.data?.totalPages || 1,
        counts: result.data?.counts || {
          Pending: 0,
          Confirmed: 0,
          Processing: 0,
          Shipped: 0,
          Delivered: 0,
          Cancelled: 0,
          total: 0,
        },
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getOrderById(id: string): Promise<Order> {
    try {
      const response = await fetch(`${BASE_URL}/orders/admin/${id}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addOrderBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    try {
      const response = await fetch(`${BASE_URL}/orders/admin/${id}/status`, {
        method: 'PATCH',
        headers: getHeaders(),
        credentials: 'include',
        body: JSON.stringify({ status }),
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addOrderBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getMyOrders(filters: { page?: number; limit?: number; status?: string; sortBy?: string; sortOrder?: string } = {}): Promise<CustomerOrdersResponse> {
    try {
      const params = new URLSearchParams();
      
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.status) params.append('status', filters.status);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      
      const response = await fetch(`${BASE_URL}/orders/my-orders${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      const orders = result.data?.orders || [];
      
      return {
        orders: addOrderBackwardCompatibilityToArray(orders),
        totalOrders: result.data?.totalOrders || orders.length,
        limit: filters.limit || 10,
        page: filters.page || 1,
        totalPages: result.data?.totalPages || 1,
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getCustomerOrderById(id: string): Promise<Order> {
    try {
      const response = await fetch(`${BASE_URL}/orders/${id}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<Order> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addOrderBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async createOrder(orderData: CreateOrderRequest): Promise<CreateOrderResponse> {
    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: getHeaders(),
        credentials: 'include',
        body: JSON.stringify(orderData),
      });

      const result: ApiResponse<CreateOrderResponse> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return {
        ...result.data,
        order: addOrderBackwardCompatibility(result.data.order),
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async trackOrder(trackData: TrackOrderRequest): Promise<Order> {
    try {
      const response = await fetch(`${BASE_URL}/orders/track`, {
        method: 'POST',
        headers: getHeaders(),
        credentials: 'include',
        body: JSON.stringify(trackData),
      });

      const result: ApiResponse<Order> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addOrderBackwardCompatibility(result.data);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async guestLogin(loginData: GuestLoginRequest): Promise<GuestLoginResponse> {
    try {
      const response = await fetch(`${BASE_URL}/orders/guest-login`, {
        method: 'POST',
        headers: getHeaders(),
        credentials: 'include',
        body: JSON.stringify(loginData),
      });

      const result: ApiResponse<GuestLoginResponse> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return {
        ...result.data,
        orders: addOrderBackwardCompatibilityToArray(result.data.orders),
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },
};
