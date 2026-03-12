import { Category } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockCategories: Category[] = [
  { id: '1', name: 'Electronics', image: 'https://picsum.photos/200/200?random=1', productCount: 45, createdAt: new Date().toISOString() },
  { id: '2', name: 'Clothing', image: 'https://picsum.photos/200/200?random=2', productCount: 32, createdAt: new Date().toISOString() },
  { id: '3', name: 'Home', image: 'https://picsum.photos/200/200?random=3', productCount: 28, createdAt: new Date().toISOString() },
  { id: '4', name: 'Sports', image: 'https://picsum.photos/200/200?random=4', productCount: 19, createdAt: new Date().toISOString() },
  { id: '5', name: 'Books', image: 'https://picsum.photos/200/200?random=5', productCount: 56, createdAt: new Date().toISOString() },
  { id: '6', name: 'Toys', image: 'https://picsum.photos/200/200?random=6', productCount: 23, createdAt: new Date().toISOString() },
  { id: '7', name: 'Beauty', image: 'https://picsum.photos/200/200?random=7', productCount: 31, createdAt: new Date().toISOString() },
  { id: '8', name: 'Automotive', image: 'https://picsum.photos/200/200?random=8', productCount: 15, createdAt: new Date().toISOString() },
];

export const categoryService = {
  async getAllCategories(): Promise<Category[]> {
    await delay(400);
    return mockCategories;
  },

  async getCategoryById(id: string): Promise<Category | null> {
    await delay(300);
    return mockCategories.find(c => c.id === id) || null;
  },

  async createCategory(category: Partial<Category>): Promise<Category> {
    await delay(400);
    const newCategory: Category = {
      id: Date.now().toString(),
      name: category.name || '',
      image: category.image,
      productCount: 0,
      createdAt: new Date().toISOString(),
    };
    mockCategories.push(newCategory);
    return newCategory;
  },

  async updateCategory(id: string, category: Partial<Category>): Promise<Category> {
    await delay(400);
    const index = mockCategories.findIndex(c => c.id === id);
    if (index !== -1) {
      mockCategories[index] = { ...mockCategories[index], ...category };
      return mockCategories[index];
    }
    throw new Error('Category not found');
  },

  async deleteCategory(id: string): Promise<boolean> {
    await delay(300);
    const index = mockCategories.findIndex(c => c.id === id);
    if (index !== -1) {
      mockCategories.splice(index, 1);
      return true;
    }
    return false;
  },
};
