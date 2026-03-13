export interface User {
  _id: string;
  id?: string;
  userName: string;
  username?: string;
  fullName: string;
  email: string;
  avatar?: string;
  coverImage?: string;
  role: 'user' | 'admin' | 'developer_admin';
  isGuest: boolean;
  mobile?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductOwner {
  _id: string;
  userName: string;
  fullName: string;
  email: string;
}

export interface ProductSize {
  name: string;
  stock: number;
}

export interface Product {
  _id: string;
  id?: string;
  productName: string;
  name?: string;
  description: string;
  price: number;
  discountedPrice?: number;
  category: string;
  categoryId?: string;
  productImage: string;
  images: string[];
  sizes: ProductSize[];
  specifications?: Record<string, any>;
  tags: string[];
  stock: number;
  status: 'pending' | 'active' | 'rejected';
  brand?: string;
  owner: ProductOwner;
  isActive: boolean;
  rating: number;
  numReviews: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  productCount?: number;
  createdAt: string;
}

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

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  errors?: any[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
