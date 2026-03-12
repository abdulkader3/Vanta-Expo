import { Product } from '@/types';
import { productService } from './productService';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const adminProductService = {
  async getAllProductsForAdmin(): Promise<Product[]> {
    await delay(500);
    const products = await productService.getAllProducts(1, 100);
    return products.data;
  },

  async approveProduct(id: string): Promise<Product> {
    await delay(400);
    const product = await productService.getProductById(id);
    if (product) {
      return productService.updateProduct(id, { status: 'active' });
    }
    throw new Error('Product not found');
  },

  async rejectProduct(id: string, reason: string): Promise<Product> {
    await delay(400);
    const product = await productService.getProductById(id);
    if (product) {
      return productService.updateProduct(id, { status: 'rejected' });
    }
    throw new Error('Product not found');
  },
};
