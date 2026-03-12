# Migration Plan

## Project Overview

- **Project Name:** React Native E-commerce Admin App
- **Backend Base URL:** https://brandbackend.onrender.com
- **Total Screens:** 24

---

## Screen Inventory

### 1. LoginScreen

- **Path:** `src/screens/LoginScreen.tsx`
- **Purpose:** User authentication (email/username login)
- **APIs Used:**
  - AuthContext (login)
- **Components:** FormInput, MaterialCommunityIcons, LinearGradient

### 2. SignUpScreen

- **Path:** `src/screens/SignUpScreen.tsx`
- **Purpose:** User registration with avatar upload
- **APIs Used:**
  - newAuthService (registerUser, showImagePickerOptions)
- **Components:** FormInput, MaterialCommunityIcons, LinearGradient

### 3. DashboardScreen

- **Path:** `src/screens/DashboardScreen.tsx`
- **Purpose:** Main admin dashboard with stats and quick actions
- **APIs Used:**
  - newProductService (getMyProducts)
- **Components:** FastImage, MaterialCommunityIcons, LinearGradient, TouchableOpacity

### 4. ProductsScreen

- **Path:** `src/screens/ProductsScreen.tsx`
- **Purpose:** Display all products with search and filters
- **APIs Used:**
  - productService (getAllProducts, clearOfflineProducts)
- **Components:** FastImage, NetworkStatusIndicator, FlatList, MaterialCommunityIcons

### 5. ProductDetailScreen

- **Path:** `src/screens/ProductDetailScreen.tsx`
- **Purpose:** Display single product details with edit/delete options
- **APIs Used:**
  - productAPIService (getProductById, deleteProduct)
  - cartService (addToCart)
- **Components:** FastImage, MaterialCommunityIcons, FlatList

### 6. OrderDetailsScreen

- **Path:** `src/screens/OrderDetailsScreen.tsx`
- **Purpose:** Display order details and update order status
- **APIs Used:**
  - orderService (getOrderById, updateOrderStatus)
- **Components:** MaterialCommunityIcons, LinearGradient, Modal, FlatList

### 7. AddProductInventoryScreen

- **Path:** `src/screens/AddProductInventoryScreen.tsx`
- **Purpose:** Add inventory details for products
- **APIs Used:**
  - productService (createProduct)
- **Components:** MaterialCommunityIcons, LinearGradient, TextInput

### 8. ProductFormScreen

- **Path:** `src/screens/ProductFormScreen.tsx`
- **Purpose:** Create/edit product form
- **APIs Used:**
  - productService (createProduct, updateProduct)
- **Components:** MaterialCommunityIcons, Image

### 9. OrdersListScreen

- **Path:** `src/screens/orders/OrdersListScreen.tsx`
- **Purpose:** Display list of all orders
- **APIs Used:**
  - orderService (getAllOrders)
  - authService (getAccessToken)
- **Components:** FastImage, MaterialCommunityIcons, LinearGradient, FlatList

### 10. UserProfileScreen

- **Path:** `src/screens/profile/UserProfileScreen.tsx`
- **Purpose:** Display user profile information
- **APIs Used:**
  - authService (getCurrentUserWithFallback)
- **Components:** FastImage, MaterialCommunityIcons, LoadingIndicator, ErrorDisplay

### 11. ProfileScreen

- **Path:** `src/screens/profile/ProfileScreen.tsx`
- **Purpose:** User profile view
- **APIs Used:**
  - authService (getMe)
  - useAuth context
- **Components:** FastImage, MaterialCommunityIcons, LogoutButton

### 12. AdminDashboardScreen

- **Path:** `src/screens/admin/AdminDashboardScreen.tsx`
- **Purpose:** Admin dashboard for product approval/rejection
- **APIs Used:**
  - adminProductService (getAllProductsForAdmin, approveProduct, rejectProduct)
  - orderService (getAllOrders)
- **Components:** FastImage, MaterialCommunityIcons, LinearGradient, Modal

### 13. BatchDeleteProductsScreen

- **Path:** `src/screens/products/BatchDeleteProductsScreen.tsx`
- **Purpose:** Delete multiple products at once
- **APIs Used:**
  - productService (getMyProducts, batchDeleteProducts)
- **Components:** FastImage, LinearGradient, LoadingIndicator, ErrorDisplay, FlatList

### 14. MyProductsScreen

- **Path:** `src/screens/products/MyProductsScreen.tsx`
- **Purpose:** Display user's own products
- **APIs Used:**
  - productService (getMyProducts, getMyProductsStats, deleteProductWithValidation)
- **Components:** FastImage, LinearGradient, LoadingIndicator, ErrorDisplay, FlatList

### 15. ProductListScreen

- **Path:** `src/screens/ProductListScreen.tsx`
- **Purpose:** List products (user + admin views)
- **APIs Used:**
  - productService (getProducts, deleteProduct)
  - adminProductService (getAllProductsForAdmin, approveProduct, rejectProduct)
- **Components:** FastImage, MaterialCommunityIcons, FlatList

### 16. ProductsListScreen

- **Path:** `src/screens/ProductsListScreen.tsx`
- **Purpose:** Advanced product browsing
- **APIs Used:**
  - newProductService (getAllProducts)
- **Components:** FastImage, MaterialCommunityIcons, FlatList, TextInput

### 17. EditProfileScreen

- **Path:** `src/screens/profile/EditProfileScreen.tsx`
- **Purpose:** Edit user profile details
- **APIs Used:**
  - authService (getCurrentUserWithFallback, changeDetails, validateUserDetails)
  - useAuth context
- **Components:** LoadingIndicator, AvatarUpload, CoverImageUpload, TextInput

### 18. ChangePasswordScreen

- **Path:** `src/screens/profile/ChangePasswordScreen.tsx`
- **Purpose:** Change user password
- **APIs Used:**
  - authService (validatePasswordStrength, changePassword)
- **Components:** MaterialCommunityIcons, LoadingIndicator, TextInput

### 19. WelcomeScreen

- **Path:** `src/screens/WelcomeScreen.tsx`
- **Purpose:** App landing/welcome page
- **APIs Used:** None
- **Components:** MaterialCommunityIcons, LinearGradient, TouchableOpacity

### 20. ChatScreen

- **Path:** `src/screens/ChatScreen.tsx`
- **Purpose:** Chat/messaging functionality
- **APIs Used:** None
- **Components:** MaterialCommunityIcons, LinearGradient, FlatList, TextInput

### 21. CategoryListScreen

- **Path:** `src/screens/CategoryListScreen.tsx`
- **Purpose:** Display product categories
- **APIs Used:**
  - categoryService (getAllCategories, deleteCategory)
- **Components:** MaterialCommunityIcons, LinearGradient, FlatList, TextInput

### 22. CategoryAddEditScreen

- **Path:** `src/screens/CategoryAddEditScreen.tsx`
- **Purpose:** Add/edit category
- **APIs Used:**
  - categoryService (getCategoryById, updateCategory, createCategory, deleteCategory)
- **Components:** MaterialCommunityIcons, LinearGradient, Image, TextInput

### 23. AddProductMediaScreen

- **Path:** `src/screens/AddProductMediaScreen.tsx`
- **Purpose:** Add product images/media
- **APIs Used:**
  - authService (getCurrentUser)
  - productService (saveProductForUser)
  - react-native-image-picker (launchImageLibrary, launchCamera)
- **Components:** MaterialCommunityIcons, LinearGradient, Image, TextInput

### 24. AddProductBasicScreen

- **Path:** `src/screens/AddProductBasicScreen.tsx`
- **Purpose:** Add basic product information
- **APIs Used:**
  - newProductService (pickProductImage)
- **Components:** MaterialCommunityIcons, LinearGradient, Image, TextInput

---

## API Endpoints Summary

| Endpoint                       | Path                      | Used By                                      |
| ------------------------------ | ------------------------- | -------------------------------------------- |
| POST /users/register           | /users/register           | SignUpScreen                                 |
| POST /users/login              | /users/login              | LoginScreen                                  |
| GET /product/                  | /product/                 | ProductsScreen, ProductsListScreen           |
| GET /product/:id               | /product/:id              | ProductDetailScreen                          |
| GET /product/my-products       | /product/my-products      | DashboardScreen, MyProductsScreen            |
| POST /product/add-product      | /product/add-product      | AddProductInventoryScreen, ProductFormScreen |
| PUT /product/:id               | /product/:id              | ProductFormScreen                            |
| DELETE /product/:id            | /product/:id              | ProductDetailScreen, ProductListScreen       |
| GET /category                  | /category                 | CategoryListScreen                           |
| POST /category/create-category | /category/create-category | CategoryAddEditScreen                        |
| PUT /category/:id              | /category/:id             | CategoryAddEditScreen                        |
| DELETE /category/:id           | /category/:id             | CategoryAddEditScreen, CategoryListScreen    |

---

## Reusable Components (Widgets)

| Component              | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| FormInput              | Text input with label and validation       |
| LoadingIndicator       | Loading spinner                            |
| ErrorDisplay           | Error message display                      |
| NetworkStatusIndicator | Network connectivity status                |
| StatusBadge            | Status indicator (active/pending/rejected) |
| LogoutButton           | Logout action button                       |
| AvatarUpload           | Profile avatar upload                      |
| CoverImageUpload       | Profile cover image upload                 |
| ProductApprovalCard    | Admin product approval card                |
| ProductFilterBar       | Admin filter bar                           |
| RejectionModal         | Product rejection reason modal             |
| ApprovalActionButtons  | Approve/reject action buttons              |
| ApprovalStatsCard      | Admin stats display                        |
| EmptyState             | Empty list placeholder                     |

---

## Detailed Widget Count Per Screen

### LoginScreen (4 widgets)

- FormInput (email/username field)
- FormInput (password field)
- TouchableOpacity (login button)
- TouchableOpacity (sign up link)

### DashboardScreen (10+ widgets)

- User profile card
- Stat cards (Total Products, Low Stock, Revenue)
- Quick action buttons (9 total)
- Menu items (Admin Dashboard, Change Password)
- Bottom navigation (5 items)
- Logout button

### ProductsScreen (8+ widgets)

- Search input
- Filter chips (3)
- Product cards (FlatList)
- FAB (add product)
- Bottom navigation (4 items)

### ProductDetailScreen (6+ widgets)

- Product image
- Size selector chips
- Status badge
- Tags display
- Action buttons (Edit, Delete)
- Gallery FlatList

---

## Migration Notes

1. **API Consolidation:** Multiple services (newProductService, productService, productAPIService) serve similar purposes. Consider consolidating into unified product service.

2. **Component Reuse:** Some screens have similar UI patterns (lists, forms). Consider creating more reusable screen templates.

3. **Authentication:** AuthContext handles auth state across the app. All protected screens rely on useAuth hook.

4. **Offline Support:** Some services have offline fallback using AsyncStorage (productService, categoryService).
