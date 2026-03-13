import { Product, Order, User } from '@/types';

export const transformProduct = (apiProduct: any): Product => {
  return {
    _id: apiProduct._id || apiProduct.id,
    id: apiProduct._id || apiProduct.id,
    productName: apiProduct.productName || apiProduct.name || '',
    name: apiProduct.productName || apiProduct.name || '',
    description: apiProduct.description || '',
    price: apiProduct.price || 0,
    discountedPrice: apiProduct.discountedPrice,
    category: apiProduct.category || '',
    categoryId: apiProduct.categoryId,
    productImage: apiProduct.productImage || apiProduct.image || '',
    images: apiProduct.images || [],
    sizes: apiProduct.sizes || [],
    specifications: apiProduct.specifications || {},
    tags: apiProduct.tags || [],
    stock: apiProduct.stock || 0,
    status: apiProduct.status || 'pending',
    brand: apiProduct.brand,
    owner: apiProduct.owner,
    isActive: apiProduct.isActive ?? true,
    rating: apiProduct.rating || 0,
    numReviews: apiProduct.numReviews || 0,
    createdAt: apiProduct.createdAt,
    updatedAt: apiProduct.updatedAt,
  };
};

export const transformOrder = (apiOrder: any): Order => {
  return {
    _id: apiOrder._id || apiOrder.id,
    customerId: apiOrder.customerId || apiOrder.customer || {},
    productId: apiOrder.productId || apiOrder.product || {},
    name: apiOrder.name || '',
    mobile: apiOrder.mobile || apiOrder.phone || '',
    address: apiOrder.address || '',
    status: apiOrder.status || 'Pending',
    size: apiOrder.size,
    createdAt: apiOrder.createdAt,
    updatedAt: apiOrder.updatedAt,
  };
};

export const transformUser = (apiUser: any): User => {
  return {
    _id: apiUser._id || apiUser.id,
    userName: apiUser.userName || apiUser.username || '',
    fullName: apiUser.fullName || apiUser.name || '',
    email: apiUser.email || '',
    avatar: apiUser.avatar,
    coverImage: apiUser.coverImage,
    role: apiUser.role || 'user',
    isGuest: apiUser.isGuest ?? false,
    mobile: apiUser.mobile,
    address: apiUser.address,
    createdAt: apiUser.createdAt,
    updatedAt: apiUser.updatedAt,
  };
};

export const transformProductsArray = (apiProducts: any[]): Product[] => {
  return apiProducts.map(transformProduct);
};

export const transformOrdersArray = (apiOrders: any[]): Order[] => {
  return apiOrders.map(transformOrder);
};
