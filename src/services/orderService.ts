import { Order, PaginatedResponse } from '@/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockOrders: Order[] = Array.from({ length: 15 }, (_, i) => ({
  id: (i + 1).toString(),
  userId: (i % 3 + 1).toString(),
  products: [
    {
      productId: (i + 1).toString(),
      name: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 200) + 50,
      quantity: Math.floor(Math.random() * 3) + 1,
      size: ['S', 'M', 'L'][i % 3],
      color: ['Red', 'Blue', 'Black'][i % 3],
      image: `https://picsum.photos/100/100?random=${i}`,
    },
  ],
  totalAmount: Math.floor(Math.random() * 500) + 100,
  status: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'][i % 5] as Order['status'],
  shippingAddress: {
    street: `${i + 1} Main Street`,
    city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][i % 5],
    state: ['NY', 'CA', 'IL', 'TX', 'AZ'][i % 5],
    zipCode: `${10000 + i}`,
    country: 'USA',
  },
  paymentMethod: ['Credit Card', 'PayPal', 'Bank Transfer'][i % 3],
  paymentStatus: ['pending', 'paid', 'failed'][i % 3] as Order['paymentStatus'],
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - i * 43200000).toISOString(),
}));

export const orderService = {
  async getAllOrders(page = 1, limit = 10): Promise<PaginatedResponse<Order>> {
    await delay(500);
    const start = (page - 1) * limit;
    const end = start + limit;
    return {
      data: mockOrders.slice(start, end),
      total: mockOrders.length,
      page,
      limit,
      totalPages: Math.ceil(mockOrders.length / limit),
    };
  },

  async getOrderById(id: string): Promise<Order | null> {
    await delay(300);
    return mockOrders.find(o => o.id === id) || null;
  },

  async updateOrderStatus(id: string, status: Order['status']): Promise<Order> {
    await delay(400);
    const order = mockOrders.find(o => o.id === id);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      return order;
    }
    throw new Error('Order not found');
  },
};
