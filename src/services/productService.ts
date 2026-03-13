import { ApiResponse } from '@/types/api';

const BASE_URL = 'https://brandbackend.onrender.com/api/v1';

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
  brand?: string;
  productImage: string;
  images: string[];
  stock: number;
  sizes: ProductSize[];
  specifications?: Record<string, any>;
  tags: string[];
  owner: ProductOwner;
  isActive: boolean;
  status: 'pending' | 'active' | 'rejected';
  rating: number;
  numReviews: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  products: Product[];
  totalProducts: number;
  limit: number;
  page: number;
  nextPage: number | null;
  prevPage: number | null;
  totalPages: number;
  pagingCounter: number;
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: string;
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

const buildQueryString = (filters: ProductFilters): string => {
  const params = new URLSearchParams();
  
  if (filters.page) params.append('page', filters.page.toString());
  if (filters.limit) params.append('limit', filters.limit.toString());
  if (filters.category) params.append('category', filters.category);
  if (filters.brand) params.append('brand', filters.brand);
  if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
  if (filters.search) params.append('search', filters.search);
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
  
  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
};

export const addBackwardCompatibility = (product: Product): Product => {
  return {
    ...product,
    id: product._id,
    name: product.productName,
  };
};

export const addBackwardCompatibilityToArray = (products: Product[] | undefined): Product[] => {
  if (!products || !Array.isArray(products)) {
    return [];
  }
  return products.map(addBackwardCompatibility);
};

export const productService = {
  async getAllProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
    try {
      const queryString = buildQueryString(filters);
      const response = await fetch(`${BASE_URL}/product${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<ProductsResponse> = await response.json();
      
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

  async getProducts(search?: string, category?: string): Promise<Product[]> {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      const response = await fetch(`${BASE_URL}/product${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<ProductsResponse> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      return addBackwardCompatibilityToArray(result.data.products);
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getProductById(id: string): Promise<Product> {
    try {
      const response = await fetch(`${BASE_URL}/product/${id}`, {
        method: 'GET',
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

  async getMyProducts(filters: { page?: number; limit?: number; status?: string } = {}): Promise<ProductsResponse> {
    try {
      const params = new URLSearchParams();
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
      if (filters.status) params.append('status', filters.status);
      
      const queryString = params.toString() ? `?${params.toString()}` : '';
      const response = await fetch(`${BASE_URL}/product/my-products${queryString}`, {
        method: 'GET',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
      
      const products = result.data?.products || [];
      
      return {
        products: addBackwardCompatibilityToArray(products),
        totalProducts: products.length,
        limit: filters.limit || 10,
        page: filters.page || 1,
        nextPage: null,
        prevPage: null,
        totalPages: 1,
        pagingCounter: 1,
      };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getMyProductsStats(): Promise<{ total: number; active: number; pending: number; rejected: number }> {
    try {
      const response = await this.getMyProducts({ limit: 100 });
      
      const products = response.products || [];
      return {
        total: products.length,
        active: products.filter(p => p.status === 'active').length,
        pending: products.filter(p => p.status === 'pending').length,
        rejected: products.filter(p => p.status === 'rejected').length,
      };
    } catch {
      return { total: 0, active: 0, pending: 0, rejected: 0 };
    }
  },

  async createProduct(productData: {
    productName: string;
    description?: string;
    price: number;
    category: string;
    brand?: string;
    stock: number;
    specifications?: Record<string, any>;
    tags?: string[];
    sizes?: ProductSize[];
    productImage: string;
    images?: string[];
  }): Promise<Product> {
    try {
      const formData = new FormData();
      
      formData.append('productName', productData.productName);
      formData.append('description', productData.description || '');
      formData.append('price', productData.price.toString());
      formData.append('category', productData.category);
      formData.append('brand', productData.brand || '');
      formData.append('stock', productData.stock.toString());
      
      if (productData.specifications) {
        formData.append('specifications', JSON.stringify(productData.specifications));
      }
      if (productData.tags && productData.tags.length > 0) {
        formData.append('tags', productData.tags.join(','));
      }
      if (productData.sizes && productData.sizes.length > 0) {
        formData.append('sizes', JSON.stringify(productData.sizes));
      }
      
      const imageUri = productData.productImage;
      const imageFileName = imageUri.split('/').pop() || 'product.jpg';
      const imageMatch = /\.(\w+)$/.exec(imageFileName);
      const imageType = imageMatch ? `image/${imageMatch[1]}` : 'image/jpeg';
      
      formData.append('productImage', {
        uri: imageUri,
        name: imageFileName,
        type: imageType,
      } as any);

      if (productData.images && productData.images.length > 0) {
        for (const img of productData.images) {
          const imgUri = img;
          const imgFileName = imgUri.split('/').pop() || 'image.jpg';
          const imgMatch = /\.(\w+)$/.exec(imgFileName);
          const imgType = imgMatch ? `image/${imgMatch[1]}` : 'image/jpeg';
          
          formData.append('images', {
            uri: imgUri,
            name: imgFileName,
            type: imgType,
          } as any);
        }
      }

      const response = await fetch(`${BASE_URL}/product/add-product`, {
        method: 'POST',
        headers: getHeaders(true),
        credentials: 'include',
        body: formData,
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

  async updateProduct(
    id: string, 
    productData: Partial<{
      productName: string;
      description: string;
      price: number;
      category: string;
      brand: string;
      stock: number;
      specifications: Record<string, any>;
      tags: string[];
      sizes: ProductSize[];
      productImage: string;
    }>
  ): Promise<Product> {
    try {
      const formData = new FormData();
      
      if (productData.productName) formData.append('productName', productData.productName);
      if (productData.description !== undefined) formData.append('description', productData.description);
      if (productData.price) formData.append('price', productData.price.toString());
      if (productData.category) formData.append('category', productData.category);
      if (productData.brand !== undefined) formData.append('brand', productData.brand);
      if (productData.stock) formData.append('stock', productData.stock.toString());
      if (productData.specifications) {
        formData.append('specifications', JSON.stringify(productData.specifications));
      }
      if (productData.tags) formData.append('tags', productData.tags.join(','));
      if (productData.sizes) formData.append('sizes', JSON.stringify(productData.sizes));
      
      if (productData.productImage) {
        const imageUri = productData.productImage;
        const imageFileName = imageUri.split('/').pop() || 'product.jpg';
        const imageMatch = /\.(\w+)$/.exec(imageFileName);
        const imageType = imageMatch ? `image/${imageMatch[1]}` : 'image/jpeg';
        
        formData.append('productImage', {
          uri: imageUri,
          name: imageFileName,
          type: imageType,
        } as any);
      }

      const response = await fetch(`${BASE_URL}/product/${id}`, {
        method: 'PATCH',
        headers: getHeaders(true),
        credentials: 'include',
        body: formData,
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

  async deleteProduct(id: string): Promise<void> {
    try {
      const response = await fetch(`${BASE_URL}/product/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
        credentials: 'include',
      });

      const result: ApiResponse<{}> = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async deleteProductWithValidation(id: string): Promise<boolean> {
    try {
      await this.deleteProduct(id);
      return true;
    } catch {
      return false;
    }
  },

  async batchDeleteProducts(ids: string[]): Promise<boolean> {
    try {
      for (const id of ids) {
        await this.deleteProduct(id);
      }
      return true;
    } catch {
      return false;
    }
  },

  async saveProductForUser(product: Partial<Product>): Promise<Product> {
    return this.createProduct({
      productName: product.productName || '',
      description: product.description,
      price: product.price || 0,
      category: product.category || '',
      brand: product.brand,
      stock: product.stock || 0,
      specifications: product.specifications,
      tags: product.tags,
      sizes: product.sizes,
      productImage: product.productImage || '',
      images: product.images,
    });
  },

  async clearOfflineProducts(): Promise<void> {
    // No offline products to clear
  },
};

export const productAPIService = {
  async getProductById(id: string): Promise<Product> {
    return productService.getProductById(id);
  },

  async deleteProduct(id: string): Promise<void> {
    return productService.deleteProduct(id);
  },
};

export const cartService = {
  async addToCart(productId: string, quantity: number, size?: string, color?: string): Promise<boolean> {
    console.log('Add to cart:', { productId, quantity, size, color });
    return true;
  },
};

export const newProductService = {
  async getAllProducts(): Promise<Product[]> {
    const result = await productService.getAllProducts({ limit: 100 });
    return result.products;
  },

  async getMyProducts(): Promise<Product[]> {
    const result = await productService.getMyProducts({ limit: 100 });
    return result.products;
  },

  async pickProductImage(): Promise<string | null> {
    return null;
  },
};
