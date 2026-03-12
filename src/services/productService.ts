import { Product, PaginatedResponse } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockProducts: Product[] = Array.from({ length: 20 }, (_, i) => ({
  id: (i + 1).toString(),
  name: `Product ${i + 1}`,
  description: `This is a detailed description for product ${i + 1}. It comes with premium quality features.`,
  price: Math.floor(Math.random() * 500) + 50,
  category: ['Electronics', 'Clothing', 'Home', 'Sports', 'Books'][i % 5],
  categoryId: (i % 5 + 1).toString(),
  images: [
    `https://picsum.photos/400/400?random=${i}`,
    `https://picsum.photos/401/401?random=${i}`,
  ],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Red', 'Blue', 'Green', 'Black'],
  stock: Math.floor(Math.random() * 100),
  status: ['active', 'pending', 'rejected'][i % 3] as 'active' | 'pending' | 'rejected',
  brand: `Brand ${i % 5 + 1}`,
  userId: (i % 3 + 1).toString(),
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - i * 43200000).toISOString(),
}));

export const productService = {
  async getAllProducts(page = 1, limit = 10): Promise<PaginatedResponse<Product>> {
    await delay(500);
    const start = (page - 1) * limit;
    const end = start + limit;
    return {
      data: mockProducts.slice(start, end),
      total: mockProducts.length,
      page,
      limit,
      totalPages: Math.ceil(mockProducts.length / limit),
    };
  },

  async getProducts(search?: string, category?: string): Promise<Product[]> {
    await delay(300);
    let products = [...mockProducts];
    if (search) {
      products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (category) {
      products = products.filter(p => p.category === category);
    }
    return products;
  },

  async getProductById(id: string): Promise<Product | null> {
    await delay(300);
    return mockProducts.find(p => p.id === id) || null;
  },

  async getMyProducts(): Promise<Product[]> {
    await delay(400);
    return mockProducts.filter(p => p.userId === '1');
  },

  async getMyProductsStats(): Promise<{ total: number; active: number; pending: number }> {
    await delay(300);
    const myProducts = mockProducts.filter(p => p.userId === '1');
    return {
      total: myProducts.length,
      active: myProducts.filter(p => p.status === 'active').length,
      pending: myProducts.filter(p => p.status === 'pending').length,
    };
  },

  async createProduct(product: Partial<Product>): Promise<Product> {
    await delay(500);
    const newProduct: Product = {
      id: Date.now().toString(),
      name: product.name || '',
      description: product.description || '',
      price: product.price || 0,
      category: product.category || '',
      categoryId: product.categoryId,
      images: product.images || [],
      sizes: product.sizes || [],
      colors: product.colors || [],
      stock: product.stock || 0,
      status: 'pending',
      brand: product.brand,
      userId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    await delay(400);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...product, updatedAt: new Date().toISOString() };
      return mockProducts[index];
    }
    throw new Error('Product not found');
  },

  async deleteProduct(id: string): Promise<boolean> {
    await delay(300);
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProducts.splice(index, 1);
      return true;
    }
    return false;
  },

  async deleteProductWithValidation(id: string): Promise<boolean> {
    return this.deleteProduct(id);
  },

  async batchDeleteProducts(ids: string[]): Promise<boolean> {
    await delay(500);
    ids.forEach(id => {
      const index = mockProducts.findIndex(p => p.id === id);
      if (index !== -1) {
        mockProducts.splice(index, 1);
      }
    });
    return true;
  },

  async saveProductForUser(product: Partial<Product>): Promise<Product> {
    return this.createProduct(product);
  },

  async clearOfflineProducts(): Promise<void> {
    // Clear offline products
  },
};

export const productAPIService = {
  async getProductById(id: string): Promise<Product | null> {
    return productService.getProductById(id);
  },

  async deleteProduct(id: string): Promise<boolean> {
    return productService.deleteProduct(id);
  },
};

export const cartService = {
  async addToCart(productId: string, quantity: number, size?: string, color?: string): Promise<boolean> {
    await delay(300);
    return true;
  },
};

export const newProductService = {
  async getAllProducts(): Promise<Product[]> {
    await delay(400);
    return mockProducts;
  },

  async getMyProducts(): Promise<Product[]> {
    return productService.getMyProducts();
  },

  async pickProductImage(): Promise<string | null> {
    return null;
  },
};
