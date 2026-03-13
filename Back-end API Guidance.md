# Back-end API Guidance

## Table of Contents
1. [Introduction](#introduction)
2. [Base URL and Environment](#base-url-and-environment)
3. [Authentication System](#authentication-system)
4. [Response Format](#response-format)
5. [User Endpoints](#user-endpoints)
6. [Product Endpoints](#product-endpoints)
7. [Order Endpoints](#order-endpoints)
8. [Customer Endpoints](#customer-endpoints)
9. [Notification Endpoints](#notification-endpoints)
10. [Discount Endpoints](#discount-endpoints)
11. [Health Check](#health-check)
12. [Real-Time Notifications](#real-time-notifications)
13. [User Roles and Permissions](#user-roles-and-permissions)
14. [Connection Between Endpoints](#connection-between-endpoints)
15. [Implementation Checklist](#implementation-checklist)

---

## Introduction

This document provides comprehensive guidance for all API endpoints in the BrandBackend application. This is an Express.js backend with MongoDB database, featuring e-commerce functionality with user management, product management, order processing, discount systems, and push notifications via Firebase.

**Technology Stack:**
- Runtime: Node.js with ES Modules
- Framework: Express.js v4.21.2
- Database: MongoDB with Mongoose v8.12.1
- Authentication: JWT (jsonwebtoken)
- File Storage: Cloudinary
- Push Notifications: Firebase Admin SDK
- Password Hashing: bcrypt

---

## Base URL and Environment

**Base URL:** `http://localhost:4000/api/v1`

The server runs on port 4000 by default (configurable via PORT environment variable).

---

## Authentication System

### Overview

The backend uses JWT (JSON Web Tokens) for authentication. There are **two separate authentication systems**:

1. **User Authentication** - For regular users and admins who want to sell products
2. **Customer Authentication** - For buyers who want to purchase products

### Token Storage

Both systems store tokens in **HTTP-only secure cookies** for security:
- `accessToken` - Short-lived token for API access
- `refreshToken` - Long-lived token for renewing access tokens

### Token Flow

1. User/Customer logs in → Server generates access and refresh tokens
2. Tokens are stored in HTTP-only cookies
3. Each protected request includes these cookies automatically
4. When access token expires, use the refresh token endpoint to get new tokens

---

## Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Success message here",
  "data": {
    // The actual data returned
  }
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message here",
  "errors": [],
  "data": null
}
```

---

## User Endpoints

**Base Path:** `/api/v1/users`

These endpoints handle user registration, login, and profile management. Users are typically people who want to sell products on the platform.

### 1. Register User

**Endpoint:** `POST /api/v1/users/register`

**Description:** Register a new user account. This is the first step for anyone who wants to sell products on the platform. The user must provide an avatar image (required) and optionally a cover image.

**Authentication Required:** No

**Content-Type:** `multipart/form-data`

**Request Body (Form Data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| userName | String | Yes | Unique username (will be converted to lowercase) |
| fullName | String | Yes | User's full name |
| email | String | Yes | User's email address (must be unique) |
| password | String | Yes | User's password |
| avatar | File | Yes | User's profile picture (image file) |
| coverImage | File | No | User's cover/banner image |

**Example Request:**
```
POST /api/v1/users/register
Content-Type: multipart/form-data

userName=johndoe&fullName=John%20Doe&email=john%40example.com&password=password123
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully 😊",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userName": "johndoe",
    "fullName": "John Doe",
    "email": "john@example.com",
    "avatar": "https://res.cloudinary.com/.../avatar.jpg",
    "coverImage": "https://res.cloudinary.com/.../cover.jpg",
    "role": "user",
    "isGuest": false,
    "createdAt": "2026-01-15T10:30:00.000Z",
    "updatedAt": "2026-01-15T10:30:00.000Z"
  }
}
```

**What Happens:**
1. Backend validates all required fields
2. Checks if username or email already exists
3. Uploads avatar and cover image to Cloudinary
4. Hashes the password using bcrypt
5. Creates user in database with default role "user"
6. Returns user object (without password and refreshToken)

**Connected To:**
- After registration, user can login at `/api/v1/users/login`
- User can add products at `/api/v1/product/add-product`
- User can view their own products at `/api/v1/product/my-products`

---

### 2. User Login

**Endpoint:** `POST /api/v1/users/login`

**Description:** Authenticate an existing user and receive JWT tokens. User can login with either username or email.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "userName": "johndoe",
  "password": "password123"
}
```

OR

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "user logged in successfully 🫡sir",
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "userName": "johndoe",
      "fullName": "John Doe",
      "email": "john@example.com",
      "avatar": "https://res.cloudinary.com/.../avatar.jpg",
      "coverImage": "https://res.cloudinary.com/.../cover.jpg",
      "role": "user",
      "isGuest": false,
      "mobile": null,
      "address": null,
      "createdAt": "2026-01-15T10:30:00.000Z",
      "updatedAt": "2026-01-15T10:30:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Cookies Set:**
- `accessToken` - HTTP-only, secure cookie
- `refreshToken` - HTTP-only, secure cookie

**What Happens:**
1. Validates username/email and password
2. Finds user in database
3. Verifies password using bcrypt
4. Generates new access and refresh tokens
5. Stores refresh token in database
6. Sets tokens in HTTP-only cookies
7. Returns user data and tokens

**Connected To:**
- After login, user can access protected endpoints
- Use `/api/v1/users/current-user-data` to get current user info
- Use `/api/v1/users/change-password` to change password
- Use `/api/v1/users/change-details` to update profile

---

### 3. User Logout

**Endpoint:** `POST /api/v1/users/logout`

**Description:** Logout the current user and clear authentication tokens.

**Authentication Required:** Yes (JWT token required)

**Request Body:** None required

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "user logged out 🫡sir",
  "data": {}
}
```

**What Happens:**
1. Backend verifies JWT token from cookie
2. Clears refresh token from database
3. Clears accessToken and refreshToken cookies from browser

**Cookies Cleared:**
- `accessToken`
- `refreshToken`

---

### 4. Refresh Access Token

**Endpoint:** `POST /api/v1/users/refreshed-token`

**Description:** Get new access token using the refresh token. This is used when the access token expires.

**Authentication Required:** No (but needs valid refresh token)

**Request Body:** None required (uses cookies)

OR

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "token been refreshed 🫡sir",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "NewRefreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**What Happens:**
1. Extracts refresh token from cookie or request body
2. Verifies refresh token
3. Generates new access token and refresh token
4. Stores new refresh token in database
5. Sets new tokens in cookies

**Error Responses:**
- 401: "unauthorized request" - No refresh token provided
- 401: "token expired" - Refresh token is invalid or expired

---

### 5. Get Current User

**Endpoint:** `POST /api/v1/users/current-user-data`

**Description:** Get the currently logged-in user's profile data.

**Authentication Required:** Yes (JWT token required)

**Request Body:** None required

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "user data send 🫡sir",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userName": "johndoe",
    "fullName": "John Doe",
    "email": "john@example.com",
    "avatar": "https://res.cloudinary.com/.../avatar.jpg",
    "coverImage": "https://res.cloudinary.com/.../cover.jpg",
    "role": "user",
    "isGuest": false,
    "mobile": null,
    "address": null,
    "createdAt": "2026-01-15T10:30:00.000Z",
    "updatedAt": "2026-01-15T10:30:00.000Z"
  }
}
```

**What Happens:**
1. Backend verifies JWT token from cookie
2. Returns the user object from the token

---

### 6. Change Password

**Endpoint:** `POST /api/v1/users/change-password`

**Description:** Change the current user's password. Requires the old password for verification.

**Authentication Required:** Yes (JWT token required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "oldPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "password changed 🫡sir",
  "data": {}
}
```

**Error Responses:**
- 400: "old and new both password are required"
- 401: "incorrect old password"
- 401: "user not logged in"

**What Happens:**
1. Validates old and new password are provided
2. Verifies the old password using bcrypt
3. Updates password in database with new hashed password

---

### 7. Change Account Details

**Endpoint:** `POST /api/v1/users/change-details`

**Description:** Update the user's fullName and email address.

**Authentication Required:** Yes (JWT token required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "fullName": "John Smith",
  "email": "johnsmith@example.com"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "details changed 🫡sir",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "userName": "johndoe",
    "fullName": "John Smith",
    "email": "johnsmith@example.com",
    "avatar": "https://res.cloudinary.com/.../avatar.jpg",
    "coverImage": "https://res.cloudinary.com/.../cover.jpg",
    "role": "user",
    "createdAt": "2026-01-15T10:30:00.000Z",
    "updatedAt": "2026-01-15T11:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Both field are required" - fullName or email missing
- 400: "Email is already used by another account"

**What Happens:**
1. Validates fullName and email are provided
2. Checks if email is already used by another user
3. Updates user in database
4. Returns updated user object

---

### 8. Change Avatar

**Endpoint:** `POST /api/v1/users/change-avatar`

**Description:** Update the user's profile picture/avatar.

**Authentication Required:** Yes (JWT token required)

**Content-Type:** `multipart/form-data`

**Request Body (Form Data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| avatar | File | Yes | New profile picture (image file) |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "avatar changed 🫡sir",
  "data": "https://res.cloudinary.com/.../new-avatar.jpg"
}
```

**Error Responses:**
- 400: "avatar is required"

**What Happens:**
1. Receives avatar file from form data
2. Uploads new avatar to Cloudinary
3. Updates user's avatar URL in database
4. Returns new avatar URL

---

### 9. Change Cover Image

**Endpoint:** `POST /api/v1/users/change-coverImage`

**Description:** Update the user's cover/banner image.

**Authentication Required:** Yes (JWT token required)

**Content-Type:** `multipart/form-data`

**Request Body (Form Data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| coverImage | File | Yes | New cover image (image file) |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "coverImage changed 🫡sir",
  "data": "https://res.cloudinary.com/.../new-cover.jpg"
}
```

**Error Responses:**
- 400: "coverImage is required"

**What Happens:**
1. Receives coverImage file from form data
2. Uploads new cover image to Cloudinary
3. Updates user's coverImage URL in database
4. Returns new cover image URL

---

## Product Endpoints

**Base Path:** `/api/v1/product`

These endpoints handle product listing, searching, and management. Products are items that users (sellers) list on the platform.

### 1. Get All Products

**Endpoint:** `GET /api/v1/product`

**Description:** Get all active (approved) products with pagination and optional filtering. This is the main endpoint for customers to browse products.

**Authentication Required:** No

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | Number | No | 1 | Page number for pagination |
| limit | Number | No | 10 | Number of products per page |
| category | String | No | - | Filter by category |
| brand | String | No | - | Filter by brand |
| minPrice | Number | No | - | Minimum price filter |
| maxPrice | Number | No | - | Maximum price filter |
| search | String | No | - | Search in product name, description, and tags |
| sortBy | String | No | createdAt | Sort field (createdAt, price, productName) |
| sortOrder | String | No | desc | Sort order (asc or desc) |

**Example Request:**
```
GET /api/v1/product?page=1&limit=10&category=Electronics&search=iphone&sortBy=price&sortOrder=asc
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Products retrieved successfully",
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "productName": "iPhone 15 Pro",
        "description": "Latest iPhone with advanced features",
        "price": 999,
        "discountedPrice": 899,
        "category": "Electronics",
        "brand": "Apple",
        "productImage": "https://res.cloudinary.com/.../product.jpg",
        "images": ["https://res.cloudinary.com/.../1.jpg", "https://res.cloudinary.com/.../2.jpg"],
        "stock": 50,
        "sizes": [
          { "name": "128GB", "stock": 20 },
          { "name": "256GB", "stock": 15 },
          { "name": "512GB", "stock": 15 }
        ],
        "specifications": { "color": "Black", "weight": "200g" },
        "tags": ["phone", "apple", "electronics"],
        "owner": {
          "_id": "507f1f77bcf86cd799439022",
          "userName": "apple_store",
          "fullName": "Apple Store",
          "email": "store@apple.com"
        },
        "isActive": true,
        "status": "active",
        "rating": 4.5,
        "numReviews": 100,
        "createdAt": "2026-01-10T10:00:00.000Z",
        "updatedAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalProducts": 50,
    "limit": 10,
    "page": 1,
    "nextPage": 2,
    "prevPage": null,
    "totalPages": 5,
    "pagingCounter": 1
  }
}
```

**What Happens:**
1. Filters products to only show active (approved) products
2. Applies category, brand, price range, and search filters
3. Sorts products by specified field
4. Applies pagination
5. Calculates and applies any active discounts
6. Returns products with owner information

**Connected To:**
- Product discounts are calculated from `/api/v1/discounts/active`
- Each product links to owner (user) at `/api/v1/users/current-user-data`
- Customers can order products at `/api/v1/orders`

---

### 2. Get My Products

**Endpoint:** `GET /api/v1/product/my-products`

**Description:** Get products owned by the currently logged-in user. This shows all products regardless of their status (pending, active, rejected).

**Authentication Required:** Yes (JWT token required)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | Number | No | 1 | Page number for pagination |
| limit | Number | No | 10 | Number of products per page |
| status | String | No | - | Filter by status: pending, active, rejected |

**Example Request:**
```
GET /api/v1/product/my-products?page=1&limit=10&status=pending
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Your products retrieved successfully",
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "productName": "iPhone 15 Pro",
        "description": "Latest iPhone",
        "price": 999,
        "discountedPrice": 899,
        "category": "Electronics",
        "brand": "Apple",
        "productImage": "https://res.cloudinary.com/.../product.jpg",
        "stock": 50,
        "status": "pending",
        "owner": {
          "_id": "507f1f77bcf86cd799439022",
          "userName": "johndoe",
          "fullName": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2026-01-15T10:00:00.000Z",
        "updatedAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalProducts": 5,
    "limit": 10,
    "page": 1,
    "totalPages": 1
  }
}
```

**What Happens:**
1. Gets the current user's ID from JWT token
2. Filters products by owner (current user)
3. Optionally filters by status
4. Returns all products including pending and rejected

**Use Case:** Sellers use this to see all their products and their approval status.

---

### 3. Get Product by ID

**Endpoint:** `GET /api/v1/product/:productId`

**Description:** Get detailed information about a single product by its ID.

**Authentication Required:** No

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| productId | String | Yes | The MongoDB ObjectId of the product |

**Example Request:**
```
GET /api/v1/product/507f1f77bcf86cd799439011
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Product retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "productName": "iPhone 15 Pro",
    "description": "Latest iPhone with advanced features",
    "price": 999,
    "discountedPrice": 899,
    "category": "Electronics",
    "brand": "Apple",
    "productImage": "https://res.cloudinary.com/.../product.jpg",
    "images": ["https://res.cloudinary.com/.../1.jpg"],
    "stock": 50,
    "sizes": [
      { "name": "128GB", "stock": 20 },
      { "name": "256GB", "stock": 15 }
    ],
    "specifications": { "color": "Black", "weight": "200g" },
    "tags": ["phone", "apple"],
    "owner": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "apple_store",
      "fullName": "Apple Store",
      "email": "store@apple.com"
    },
    "isActive": true,
    "status": "active",
    "rating": 4.5,
    "numReviews": 100,
    "createdAt": "2026-01-10T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Product not found",
  "errors": [],
  "data": null
}
```

**What Happens:**
1. Finds product by ID in database
2. Populates owner information
3. Calculates and applies any active discounts
4. Returns product details

---

### 4. Add Product

**Endpoint:** `POST /api/v1/product/add-product`

**Description:** Create a new product listing. The product starts with "pending" status and requires admin approval before becoming visible to customers.

**Authentication Required:** Yes (JWT token required)

**Content-Type:** `multipart/form-data`

**Request Body (Form Data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| productName | String | Yes | Name of the product |
| description | String | No | Detailed description |
| price | Number | Yes | Product price |
| category | String | Yes | Product category (e.g., Electronics, Clothing) |
| brand | String | No | Brand name |
| stock | Number | Yes | Available stock quantity |
| specifications | JSON String | No | Product specifications as JSON |
| tags | String | No | Comma-separated tags |
| sizes | JSON String | No | Available sizes with stock as JSON |
| productImage | File | Yes | Main product image |
| images | File | No | Additional images (up to 5) |

**Example Request:**
```
POST /api/v1/product/add-product
Content-Type: multipart/form-data

productName=iPhone%2015%20Pro&description=Latest%20iPhone&price=999&category=Electronics&brand=Apple&stock=50
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Product created successfully 🎉",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "productName": "iPhone 15 Pro",
    "description": "Latest iPhone",
    "price": 999,
    "category": "Electronics",
    "brand": "Apple",
    "productImage": "https://res.cloudinary.com/.../product.jpg",
    "images": [],
    "stock": 50,
    "sizes": [],
    "specifications": {},
    "tags": [],
    "owner": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "johndoe",
      "fullName": "John Doe",
      "email": "john@example.com"
    },
    "isActive": false,
    "status": "pending",
    "rating": 0,
    "numReviews": 0,
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Product name, price, category, and stock are required"
- 400: "Product image is required"

**What Happens:**
1. Validates required fields
2. Uploads product images to Cloudinary
3. Parses specifications, tags, and sizes (if provided as strings)
4. Creates product with status "pending" and isActive false
5. Associates product with the current user (owner)
6. Returns created product

**Product Status Flow:**
1. Product created → Status: "pending"
2. Admin approves → Status: "active", isActive: true
3. Admin rejects → Status: "rejected", isActive: false

**Connected To:**
- After creation, product appears in `/api/v1/product/my-products`
- Admin can approve at `/api/v1/product/admin/:productId/approve`
- Admin can reject at `/api/v1/product/admin/:productId/reject`
- Only active products appear in `/api/v1/product`

---

### 5. Update Product

**Endpoint:** `PATCH /api/v1/product/:productId`

**Description:** Update an existing product. Only the product owner can update their products.

**Authentication Required:** Yes (JWT token required, must be product owner)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| productId | String | Yes | The MongoDB ObjectId of the product |

**Content-Type:** `multipart/form-data`

**Request Body (Form Data):**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| productName | String | No | Name of the product |
| description | String | No | Detailed description |
| price | Number | No | Product price |
| category | String | No | Product category |
| brand | String | No | Brand name |
| stock | Number | No | Available stock quantity |
| specifications | JSON String | No | Product specifications |
| tags | String | No | Comma-separated tags |
| sizes | JSON String | No | Available sizes with stock |
| productImage | File | No | New main product image |
| images | File | No | Additional images |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Product updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "productName": "iPhone 15 Pro Max",
    "description": "Updated description",
    "price": 1099,
    "category": "Electronics",
    "brand": "Apple",
    "productImage": "https://res.cloudinary.com/.../new-product.jpg",
    "images": ["https://res.cloudinary.com/.../1.jpg"],
    "stock": 30,
    "status": "pending",
    "owner": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "johndoe",
      "fullName": "John Doe"
    },
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T12:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Product ID is required"
- 403: "You are not authorized to update this product"
- 404: "Product not found"

**What Happens:**
1. Verifies product exists
2. Verifies current user is the product owner
3. Updates provided fields
4. Uploads new images if provided (appends to existing)
5. Returns updated product

**Note:** Updating a product resets its status to "pending" and requires admin re-approval.

---

### 6. Delete Product

**Endpoint:** `DELETE /api/v1/product/:productId`

**Description:** Permanently delete a product. Only the product owner can delete their products. This is a hard delete - the product is completely removed from the database.

**Authentication Required:** Yes (JWT token required, must be product owner)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| productId | String | Yes | The MongoDB ObjectId of the product |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Product deleted successfully",
  "data": {}
}
```

**Error Responses:**
- 400: "Product ID is required"
- 403: "You are not authorized to delete this product"
- 404: "Product not found"

**What Happens:**
1. Verifies product exists
2. Verifies current user is the product owner
3. Permanently deletes product from database

**Warning:** This action cannot be undone. All data associated with the product will be lost.

---

### 7. Get All Products (Admin)

**Endpoint:** `GET /api/v1/product/admin/all-products`

**Description:** Get all products including pending, active, and rejected. This is for admin users to manage product approvals.

**Authentication Required:** Yes (JWT + Admin role required)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | Number | No | 1 | Page number for pagination |
| limit | Number | No | 10 | Number of products per page |
| status | String | No | - | Filter by status: pending, active, rejected |
| category | String | No | - | Filter by category |
| search | String | No | - | Search in product name, description, tags |
| sortBy | String | No | createdAt | Sort field |
| sortOrder | String | No | desc | Sort order |

**Example Request:**
```
GET /api/v1/product/admin/all-products?status=pending&page=1&limit=20
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Admin products retrieved successfully",
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "productName": "iPhone 15 Pro",
        "description": "Latest iPhone",
        "price": 999,
        "category": "Electronics",
        "brand": "Apple",
        "productImage": "https://res.cloudinary.com/.../product.jpg",
        "stock": 50,
        "status": "pending",
        "owner": {
          "_id": "507f1f77bcf86cd799439022",
          "userName": "johndoe",
          "fullName": "John Doe"
        },
        "createdAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalProducts": 100,
    "limit": 10,
    "page": 1,
    "totalPages": 10,
    "counts": {
      "pending": 20,
      "active": 70,
      "rejected": 10,
      "total": 100
    }
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied. Admin only.",
  "errors": [],
  "data": null
}
```

**What Happens:**
1. Verifies JWT token and admin role
2. Returns all products regardless of status
3. Includes status counts for dashboard
4. Supports filtering and search

---

### 8. Approve Product (Admin)

**Endpoint:** `PATCH /api/v1/product/admin/:productId/approve`

**Description:** Approve a pending or rejected product, making it visible to customers.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| productId | String | Yes | The MongoDB ObjectId of the product |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Product approved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "productName": "iPhone 15 Pro",
    "price": 999,
    "category": "Electronics",
    "status": "active",
    "isActive": true,
    "owner": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "johndoe",
      "fullName": "John Doe"
    },
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T12:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Product is already approved"
- 404: "Product not found"

**What Happens:**
1. Verifies product exists
2. Sets status to "active" and isActive to true
3. Returns updated product

**Connected To:**
- After approval, product appears in public `/api/v1/product`
- Product owner is notified (if notification system integrated)

---

### 9. Reject Product (Admin)

**Endpoint:** `PATCH /api/v1/product/admin/:productId/reject`

**Description:** Reject a product, making it invisible to customers. Optionally provide a reason for rejection.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| productId | String | Yes | The MongoDB ObjectId of the product |

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "reason": "Product violates our policy: prohibited item"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Product rejected successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "productName": "iPhone 15 Pro",
    "price": 999,
    "category": "Electronics",
    "status": "rejected",
    "isActive": false,
    "rejectionReason": "Product violates our policy: prohibited item",
    "owner": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "johndoe",
      "fullName": "John Doe"
    },
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T12:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Product is already rejected"
- 404: "Product not found"

**What Happens:**
1. Verifies product exists
2. Sets status to "rejected" and isActive to false
3. Stores rejection reason if provided
4. Returns updated product

---

## Order Endpoints

**Base Path:** `/api/v1/orders`

These endpoints handle order creation, tracking, and management. Orders are purchases made by customers.

### 1. Create Order

**Endpoint:** `POST /api/v1/orders`

**Description:** Create a new order for a product. This endpoint handles both guest customers and authenticated customers. If the customer doesn't exist, it creates a new one.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "productId": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "mobile": "+1234567890",
  "address": "123 Main Street, City, Country",
  "size": "256GB"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Order created successfully",
  "data": {
    "order": {
      "_id": "507f1f77bcf86cd799439099",
      "customerId": {
        "_id": "507f1f77bcf86cd799439088",
        "phone": "+1234567890",
        "name": "John Doe",
        "address": "123 Main Street, City, Country"
      },
      "productId": {
        "_id": "507f1f77bcf86cd799439011",
        "productName": "iPhone 15 Pro",
        "price": 999,
        "productImage": "https://res.cloudinary.com/.../product.jpg",
        "category": "Electronics"
      },
      "name": "John Doe",
      "mobile": "+1234567890",
      "address": "123 Main Street, City, Country",
      "status": "Pending",
      "size": "256GB",
      "createdAt": "2026-01-15T10:00:00.000Z",
      "updatedAt": "2026-01-15T10:00:00.000Z"
    },
    "customer": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Responses:**
- 400: "Product ID is required"
- 400: "Mobile number is required"
- 400: "Delivery address is required"
- 400: "Customer name is required"
- 400: "Product is not available for order"
- 404: "Product not found"

**Cookies Set:**
- `accessToken` - HTTP-only, secure cookie
- `refreshToken` - HTTP-only, secure cookie

**What Happens:**
1. Validates all required fields
2. Checks if product exists and is active
3. Finds existing customer by phone or creates new one
4. Creates order with status "Pending"
5. Sends push notification to admin about new order
6. Generates authentication tokens for auto-login
7. Returns order, customer data, and tokens

**Real-Time Notification:**
- When order is created, admin receives a push notification via Firebase
- Notification includes: order ID, product name, customer name, and mobile number

**Connected To:**
- Order is linked to customer at `/api/v1/customers/login`
- Order is linked to product at `/api/v1/product/:productId`
- Admin can update order status at `/api/v1/orders/admin/:orderId/status`
- Customer can track order at `/api/v1/orders/track`

---

### 2. Track Order

**Endpoint:** `POST /api/v1/orders/track`

**Description:** Track an order by providing order ID and mobile number. This is for customers to check their order status without logging in.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "orderId": "507f1f77bcf86cd799439099",
  "mobile": "+1234567890"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order tracked successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439099",
    "customerId": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "productId": {
      "_id": "507f1f77bcf86cd799439011",
      "productName": "iPhone 15 Pro",
      "description": "Latest iPhone",
      "price": 999,
      "productImage": "https://res.cloudinary.com/.../product.jpg",
      "category": "Electronics",
      "brand": "Apple",
      "stock": 50,
      "sizes": [
        { "name": "128GB", "stock": 20 },
        { "name": "256GB", "stock": 15 }
      ]
    },
    "name": "John Doe",
    "mobile": "+1234567890",
    "address": "123 Main Street, City, Country",
    "status": "Pending",
    "size": "256GB",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Order ID is required"
- 400: "Mobile number is required"
- 401: "Mobile number does not match this order"
- 404: "Order not found"

---

### 3. Guest Login with Mobile

**Endpoint:** `POST /api/v1/orders/guest-login`

**Description:** Login as a customer using mobile number. Returns all orders associated with that mobile number and authentication tokens.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "mobile": "+1234567890"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "customer": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "orders": [
      {
        "_id": "507f1f77bcf86cd799439099",
        "productId": {
          "productName": "iPhone 15 Pro",
          "price": 999,
          "productImage": "https://res.cloudinary.com/.../product.jpg",
          "category": "Electronics"
        },
        "name": "John Doe",
        "mobile": "+1234567890",
        "address": "123 Main Street, City, Country",
        "status": "Pending",
        "size": "256GB",
        "createdAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalOrders": 1,
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Response:**
- 400: "Mobile number is required"
- 404: "No orders found for this mobile number"

**Cookies Set:**
- `accessToken` - HTTP-only, secure cookie
- `refreshToken` - HTTP-only, secure cookie

---

### 4. Get All Orders (Admin)

**Endpoint:** `GET /api/v1/orders/admin/all-orders`

**Description:** Get all orders with optional filtering. This is for admin users to manage orders.

**Authentication Required:** Yes (JWT + Admin role required)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | Number | No | 1 | Page number for pagination |
| limit | Number | No | 10 | Number of orders per page |
| status | String | No | - | Filter by status: Pending, Confirmed, Processing, Shipped, Delivered, Cancelled |
| sortBy | String | No | createdAt | Sort field |
| sortOrder | String | No | desc | Sort order |

**Example Request:**
```
GET /api/v1/orders/admin/all-orders?status=Pending&page=1&limit=20
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Orders retrieved successfully",
  "data": {
    "orders": [
      {
        "_id": "507f1f77bcf86cd799439099",
        "customer": {
          "phone": "+1234567890",
          "name": "John Doe",
          "address": "123 Main Street, City, Country"
        },
        "productId": {
          "_id": "507f1f77bcf86cd799439011",
          "productName": "iPhone 15 Pro",
          "description": "Latest iPhone",
          "price": 999,
          "productImage": "https://res.cloudinary.com/.../product.jpg",
          "category": "Electronics",
          "brand": "Apple",
          "stock": 50,
          "images": [],
          "sizes": []
        },
        "name": "John Doe",
        "mobile": "+1234567890",
        "address": "123 Main Street, City, Country",
        "status": "Pending",
        "size": "256GB",
        "createdAt": "2026-01-15T10:00:00.000Z",
        "updatedAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalOrders": 50,
    "limit": 10,
    "page": 1,
    "totalPages": 5,
    "counts": {
      "Pending": 10,
      "Confirmed": 15,
      "Processing": 10,
      "Shipped": 8,
      "Delivered": 5,
      "Cancelled": 2,
      "total": 50
    }
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied. Admin only.",
  "errors": [],
  "data": null
}
```

**What Happens:**
1. Verifies JWT token and admin role
2. Returns all orders with optional status filter
3. Includes status counts for dashboard
4. Populates customer and product details

---

### 5. Update Order Status (Admin)

**Endpoint:** `PATCH /api/v1/orders/admin/:orderId/status`

**Description:** Update the status of an order. This is used by admins to process orders through various stages.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| orderId | String | Yes | The MongoDB ObjectId of the order |

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "status": "Confirmed"
}
```

**Valid Status Values:**
- Pending
- Confirmed
- Processing
- Shipped
- Delivered
- Cancelled

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order status updated to Confirmed successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439099",
    "customerId": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "productId": {
      "_id": "507f1f77bcf86cd799439011",
      "productName": "iPhone 15 Pro",
      "price": 999,
      "productImage": "https://res.cloudinary.com/.../product.jpg",
      "category": "Electronics"
    },
    "name": "John Doe",
    "mobile": "+1234567890",
    "address": "123 Main Street, City, Country",
    "status": "Confirmed",
    "size": "256GB",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T11:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Order ID is required"
- 400: "Status is required"
- 400: "Invalid status. Allowed values: Pending, Confirmed, Processing, Shipped, Delivered, Cancelled"
- 404: "Order not found"

**Real-Time Notification:**
- When order status is updated, customer receives a push notification via Firebase
- Notification includes: order status, product name

**Status Flow:**
```
Pending → Confirmed → Processing → Shipped → Delivered
                                    ↓
                                Cancelled
```

---

### 6. Get Order by ID (Admin)

**Endpoint:** `GET /api/v1/orders/admin/:orderId`

**Description:** Get detailed information about a specific order.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| orderId | String | Yes | The MongoDB ObjectId of the order |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439099",
    "customerId": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "productId": {
      "_id": "507f1f77bcf86cd799439011",
      "productName": "iPhone 15 Pro",
      "description": "Latest iPhone",
      "price": 999,
      "productImage": "https://res.cloudinary.com/.../product.jpg",
      "category": "Electronics",
      "brand": "Apple",
      "stock": 50,
      "images": [],
      "sizes": []
    },
    "name": "John Doe",
    "mobile": "+1234567890",
    "address": "123 Main Street, City, Country",
    "status": "Pending",
    "size": "256GB",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Response:**
- 404: "Order not found"

---

### 7. Get My Orders

**Endpoint:** `GET /api/v1/orders/my-orders`

**Description:** Get all orders for the currently logged-in customer.

**Authentication Required:** Yes (Customer JWT token required)

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | Number | No | 1 | Page number for pagination |
| limit | Number | No | 10 | Number of orders per page |
| status | String | No | - | Filter by status |
| sortBy | String | No | createdAt | Sort field |
| sortOrder | String | No | desc | Sort order |

**Example Request:**
```
GET /api/v1/orders/my-orders?page=1&limit=10&status=Pending
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Your orders retrieved successfully",
  "data": {
    "orders": [
      {
        "_id": "507f1f77bcf86cd799439099",
        "productId": {
          "_id": "507f1f77bcf86cd799439011",
          "productName": "iPhone 15 Pro",
          "description": "Latest iPhone",
          "price": 999,
          "productImage": "https://res.cloudinary.com/.../product.jpg",
          "category": "Electronics",
          "brand": "Apple",
          "stock": 50,
          "images": [],
          "sizes": []
        },
        "name": "John Doe",
        "mobile": "+1234567890",
        "address": "123 Main Street, City, Country",
        "status": "Pending",
        "size": "256GB",
        "createdAt": "2026-01-15T10:00:00.000Z",
        "updatedAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalOrders": 5,
    "limit": 10,
    "page": 1,
    "totalPages": 1
  }
}
```

**What Happens:**
1. Verifies customer JWT token
2. Filters orders by current customer ID
3. Returns orders with product details

---

### 8. Get Order by ID (Customer)

**Endpoint:** `GET /api/v1/orders/:orderId`

**Description:** Get detailed information about a specific order. Customers can only view their own orders.

**Authentication Required:** Yes (Customer JWT token required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| orderId | String | Yes | The MongoDB ObjectId of the order |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Order retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439099",
    "customerId": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country"
    },
    "productId": {
      "_id": "507f1f77bcf86cd799439011",
      "productName": "iPhone 15 Pro",
      "description": "Latest iPhone",
      "price": 999,
      "productImage": "https://res.cloudinary.com/.../product.jpg",
      "category": "Electronics",
      "brand": "Apple",
      "stock": 50,
      "images": [],
      "sizes": []
    },
    "name": "John Doe",
    "mobile": "+1234567890",
    "address": "123 Main Street, City, Country",
    "status": "Pending",
    "size": "256GB",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

---

## Customer Endpoints

**Base Path:** `/api/v1/customers`

These endpoints handle customer (buyer) authentication and profile management. Customers are people who purchase products on the platform.

### 1. Customer Login/Register

**Endpoint:** `POST /api/v1/customers/login`

**Description:** Login as a customer using phone number, or register a new customer if they don't exist.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "phone": "+1234567890",
  "name": "John Doe",
  "address": "123 Main Street, City, Country"
}
```

**For existing customers (just login):**
```json
{
  "phone": "+1234567890"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Customer logged in successfully",
  "data": {
    "customer": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country",
      "deviceToken": null,
      "createdAt": "2026-01-15T10:00:00.000Z",
      "updatedAt": "2026-01-15T10:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Error Responses:**
- 400: "Phone number is required"
- 400: "Name is required for new customers"

**Cookies Set:**
- `accessToken` - HTTP-only, secure cookie
- `refreshToken` - HTTP-only, secure cookie

**What Happens:**
1. Checks if customer exists with given phone number
2. If not exists, creates new customer (requires name)
3. If exists, updates name/address if provided
4. Generates authentication tokens
5. Returns customer data and tokens

**Connected To:**
- After login, customer can access `/api/v1/customers/me`
- Customer can view orders at `/api/v1/customers/orders`
- Customer can register device token at `/api/v1/customers/register-device`

---

### 2. Refresh Customer Token

**Endpoint:** `POST /api/v1/customers/refresh-token`

**Description:** Get new access token using the refresh token.

**Authentication Required:** No (but needs valid refresh token)

**Request Body:** None required (uses cookies)

OR

```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Access token refreshed",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Cookies Set:**
- `accessToken` - Updated HTTP-only, secure cookie
- `refreshToken` - Updated HTTP-only, secure cookie

---

### 3. Customer Logout

**Endpoint:** `POST /api/v1/customers/logout`

**Description:** Logout the current customer and clear authentication tokens.

**Authentication Required:** Yes (Customer JWT token required)

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Customer logged out successfully",
  "data": {}
}
```

**Cookies Cleared:**
- `accessToken`
- `refreshToken`

---

### 4. Get Current Customer

**Endpoint:** `GET /api/v1/customers/me`

**Description:** Get the currently logged-in customer's profile data.

**Authentication Required:** Yes (Customer JWT token required)

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Customer fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439088",
    "phone": "+1234567890",
    "name": "John Doe",
    "address": "123 Main Street, City, Country",
    "deviceToken": null,
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

---

### 5. Get Customer Orders

**Endpoint:** `GET /api/v1/customers/orders`

**Description:** Get the current customer's orders. This is a wrapper endpoint that redirects to the order endpoint.

**Authentication Required:** Yes (Customer JWT token required)

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Customer orders fetched successfully",
  "data": {
    "customer": {
      "_id": "507f1f77bcf86cd799439088",
      "phone": "+1234567890",
      "name": "John Doe",
      "address": "123 Main Street, City, Country",
      "deviceToken": null
    },
    "message": "Use /orders/my-orders endpoint to get customer orders"
  }
}
```

**Note:** For actual orders, use `/api/v1/orders/my-orders` instead.

---

### 6. Register Device Token

**Endpoint:** `POST /api/v1/customers/register-device`

**Description:** Register the customer's device token for push notifications. This enables real-time order status updates via Firebase.

**Authentication Required:** Yes (Customer JWT token required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "deviceToken": "firebase_device_token_here"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Device token registered successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439088",
    "phone": "+1234567890",
    "name": "John Doe",
    "address": "123 Main Street, City, Country",
    "deviceToken": "firebase_device_token_here",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T11:00:00.000Z"
  }
}
```

**Error Response:**
- 400: "Device token is required"

**What Happens:**
1. Receives Firebase device token from frontend
2. Stores device token in customer record
3. When admin updates order status, customer receives push notification

**Real-Time Notification:**
- After registering device token, customer will receive push notifications when:
  - Order status changes (Confirmed, Processing, Shipped, Delivered, Cancelled)

---

## Notification Endpoints

**Base Path:** `/api/v1/notifications`

These endpoints handle admin device registration and push notification testing.

### 1. Register Admin Device

**Endpoint:** `POST /api/v1/notifications/register-device`

**Description:** Register the admin's device token for receiving push notifications about new orders.

**Authentication Required:** No

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "deviceToken": "firebase_device_token_here"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Admin device registered successfully",
  "data": {
    "deviceToken": "firebase_device_token_here"
  }
}
```

**Error Response:**
- 400: "Device token is required"

**What Happens:**
1. Stores the Firebase device token in server memory
2. When new orders are created, admin receives push notification

**Implementation:** This endpoint should be called from the admin frontend when the admin logs in or in the app's initialization.

---

### 2. Send Test Notification

**Endpoint:** `POST /api/v1/notifications/test-notification`

**Description:** Send a test push notification to verify the notification system is working.

**Authentication Required:** No (but device must be registered first)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "title": "Test Title",
  "body": "This is a test notification message"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Test notification sent successfully",
  "data": {
    "success": true,
    "messageId": "firebase_message_id"
  }
}
```

**Error Response:**
- 400: "Admin device not registered. Please register your device first."

**Use Case:** Use this to test if Firebase push notifications are configured correctly.

---

### 3. Get Admin Device Status

**Endpoint:** `GET /api/v1/notifications/status`

**Description:** Check if admin device is registered for push notifications.

**Authentication Required:** No

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Admin device status",
  "data": {
    "isRegistered": true,
    "deviceToken": "firebase_device_tok...1234"
  }
}
```

**Response (Not Registered):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Admin device status",
  "data": {
    "isRegistered": false,
    "deviceToken": null
  }
}
```

---

## Discount Endpoints

**Base Path:** `/api/v1/discounts`

These endpoints handle discount management. Discounts can be applied globally, to categories, or to specific products.

### 1. Create Global Discount

**Endpoint:** `POST /api/v1/discounts/global`

**Description:** Create a discount that applies to all products on the platform.

**Authentication Required:** Yes (JWT + Admin role required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "percentage": 20,
  "startDate": "2026-01-01",
  "endDate": "2026-12-31"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Global discount created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439077",
    "type": "global",
    "percentage": 20,
    "startDate": "2026-01-01T00:00:00.000Z",
    "endDate": "2026-12-31T23:59:59.000Z",
    "isActive": true,
    "createdBy": "507f1f77bcf86cd799439022",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Percentage, start date, and end date are required"
- 400: "End date must be after start date"
- 400: "A global discount is already active in this date range"

**Validation:**
- percentage: 0-100
- endDate must be after startDate

**Connected To:**
- Affects all products in `/api/v1/product`
- Displayed in `/api/v1/discounts/active`

---

### 2. Create Category Discount

**Endpoint:** `POST /api/v1/discounts/category`

**Description:** Create a discount that applies to all products in a specific category.

**Authentication Required:** Yes (JWT + Admin role required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "percentage": 15,
  "category": "Electronics",
  "startDate": "2026-01-01",
  "endDate": "2026-06-30"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Category discount created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439077",
    "type": "category",
    "percentage": 15,
    "category": "Electronics",
    "startDate": "2026-01-01T00:00:00.000Z",
    "endDate": "2026-06-30T23:59:59.000Z",
    "isActive": true,
    "createdBy": "507f1f77bcf86cd799439022",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Percentage, category, start date, and end date are required"
- 400: "Category does not exist"
- 400: "End date must be after start date"
- 400: "A discount for this category is already active in this date range"

**Validation:**
- category must match an existing product category

---

### 3. Create Product Discount

**Endpoint:** `POST /api/v1/discounts/product`

**Description:** Create a discount for a specific product.

**Authentication Required:** Yes (JWT + Admin role required)

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "percentage": 25,
  "productId": "507f1f77bcf86cd799439011",
  "startDate": "2026-01-01",
  "endDate": "2026-03-31"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Product discount created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439077",
    "type": "product",
    "percentage": 25,
    "productId": "507f1f77bcf86cd799439011",
    "category": "Electronics",
    "startDate": "2026-01-01T00:00:00.000Z",
    "endDate": "2026-03-31T23:59:59.000Z",
    "isActive": true,
    "createdBy": "507f1f77bcf86cd799439022",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Percentage, productId, start date, and end date are required"
- 404: "Product not found"
- 400: "End date must be after start date"
- 400: "A discount for this product is already active in this date range"

---

### 4. Get All Discounts

**Endpoint:** `GET /api/v1/discounts`

**Description:** Get all discounts with optional filtering.

**Authentication Required:** No

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| type | String | No | Filter by type: global, category, product |
| isActive | String | No | Filter by active status: true, false |
| page | Number | No | Page number |
| limit | Number | No | Items per page |

**Example Request:**
```
GET /api/v1/discounts?type=global&isActive=true&page=1&limit=10
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Discounts retrieved successfully",
  "data": {
    "docs": [
      {
        "_id": "507f1f77bcf86cd799439077",
        "type": "global",
        "percentage": 20,
        "startDate": "2026-01-01T00:00:00.000Z",
        "endDate": "2026-12-31T23:59:59.000Z",
        "category": null,
        "productId": null,
        "isActive": true,
        "createdBy": {
          "_id": "507f1f77bcf86cd799439022",
          "userName": "admin",
          "fullName": "Admin User"
        },
        "createdAt": "2026-01-15T10:00:00.000Z"
      }
    ],
    "totalDocs": 5,
    "limit": 10,
    "page": 1,
    "totalPages": 1
  }
}
```

---

### 5. Get Active Discounts

**Endpoint:** `GET /api/v1/discounts/active`

**Description:** Get all currently active discounts (where current date is between startDate and endDate).

**Authentication Required:** No

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Active discounts retrieved successfully",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439077",
      "type": "global",
      "percentage": 20,
      "startDate": "2026-01-01T00:00:00.000Z",
      "endDate": "2026-12-31T23:59:59.000Z",
      "isActive": true,
      "createdBy": {
        "_id": "507f1f77bcf86cd799439022",
        "userName": "admin",
        "fullName": "Admin User",
        "email": "admin@example.com"
      },
      "productId": null
    },
    {
      "_id": "507f1f77bcf86cd799439078",
      "type": "product",
      "percentage": 25,
      "productId": {
        "_id": "507f1f77bcf86cd799439011",
        "productName": "iPhone 15 Pro"
      }
    }
  ]
}
```

**Use Case:** Frontend calls this to display current discounts to users.

---

### 6. Update Discount

**Endpoint:** `PATCH /api/v1/discounts/:discountId`

**Description:** Update an existing discount's percentage, dates, or active status.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| discountId | String | Yes | The MongoDB ObjectId of the discount |

**Content-Type:** `application/json`

**Request Body:**
```json
{
  "percentage": 30,
  "startDate": "2026-02-01",
  "endDate": "2026-07-31",
  "isActive": true
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Discount updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439077",
    "type": "global",
    "percentage": 30,
    "startDate": "2026-02-01T00:00:00.000Z",
    "endDate": "2026-07-31T23:59:59.000Z",
    "isActive": true,
    "createdBy": {
      "_id": "507f1f77bcf86cd799439022",
      "userName": "admin",
      "fullName": "Admin User",
      "email": "admin@example.com"
    },
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T12:00:00.000Z"
  }
}
```

**Error Responses:**
- 400: "Discount ID is required"
- 400: "Percentage must be between 0 and 100"
- 400: "End date must be after start date"
- 404: "Discount not found"

---

### 7. Delete Discount

**Endpoint:** `DELETE /api/v1/discounts/:discountId`

**Description:** Delete (deactivate) a discount. This is a soft delete - the discount record remains but is marked as inactive.

**Authentication Required:** Yes (JWT + Admin role required)

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| discountId | String | Yes | The MongoDB ObjectId of the discount |

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Discount deleted successfully",
  "data": {}
}
```

**Error Response:**
- 400: "Discount ID is required"
- 404: "Discount not found"

**What Happens:**
1. Sets isActive to false instead of deleting the record
2. Discount no longer applies to products

---

## Health Check

**Endpoint:** `GET /health`

**Description:** A lightweight health check endpoint that doesn't require database queries. Use this to verify the server is running.

**Authentication Required:** No

**Response (200 OK):**
```json
{
  "status": "ok",
  "uptime": 123.45
}
```

**Use Case:** Load balancers, monitoring systems, and container orchestration use this to check server health.

---

## Real-Time Notifications

### Overview

The backend uses **Firebase Cloud Messaging (FCM)** for push notifications. This enables real-time communication between the server and mobile/web clients.

### Notification Flow

#### 1. New Order Notification (Admin receives)
```
Customer places order
    ↓
POST /api/v1/orders (create order)
    ↓
Backend creates order in database
    ↓
Backend sends push notification to admin's registered device
    ↓
Admin receives: "🛒 New Order Received! - [Customer Name] ordered [Product Name]"
```

**Notification Data:**
```json
{
  "title": "🛒 New Order Received!",
  "body": "John Doe ordered iPhone 15 Pro - +1234567890",
  "data": {
    "orderId": "507f1f77bcf86cd799439099",
    "type": "new_order"
  }
}
```

#### 2. Order Status Update Notification (Customer receives)
```
Admin updates order status
    ↓
PATCH /api/v1/orders/admin/:orderId/status
    ↓
Backend updates order status in database
    ↓
Backend sends push notification to customer's registered device
    ↓
Customer receives: "📦 Order Status Updated! - Your order for [Product Name] is now: [Status]"
```

**Notification Data:**
```json
{
  "title": "📦 Order Status Updated!",
  "body": "Your order for iPhone 15 Pro is now: Shipped",
  "data": {
    "orderId": "507f1f77bcf86cd799439099",
    "status": "Shipped",
    "type": "order_status_update"
  }
}
```

### Status Emoji Mapping

| Status | Emoji |
|--------|-------|
| Pending | ⏳ |
| Confirmed | ✅ |
| Processing | 📦 |
| Shipped | 🚚 |
| Delivered | 🎉 |
| Cancelled | ❌ |

### What You Need to Implement

1. **Admin Side:**
   - Register admin device token at `POST /api/v1/notifications/register-device`
   - After registration, admin receives push notifications for new orders

2. **Customer Side:**
   - Register customer device token at `POST /api/v1/customers/register-device`
   - After registration, customer receives push notifications for order status updates

3. **Frontend Implementation:**
   - Integrate Firebase SDK in your frontend app
   - Get device token from Firebase
   - Send token to appropriate registration endpoint

---

## User Roles and Permissions

The backend supports three user roles:

| Role | Description | Access Level |
|------|-------------|--------------|
| `user` | Regular user | Can create/manage own products, cannot access admin endpoints |
| `admin` | Administrator | Full access to all endpoints including product approval, order management, discount management |
| `developer_admin` | Developer admin | Same as admin, can manage system settings |

### Middleware

1. **verifyJWT** - Verifies JWT token for regular users
2. **verifyAdmin** - Verifies JWT and checks for admin role
3. **verifyCustomerJWT** - Verifies JWT token for customers

---

## Connection Between Endpoints

### User Journey (Seller)

```
1. Register: POST /api/v1/users/register
        ↓
2. Login: POST /api/v1/users/login
        ↓
3. Add Product: POST /api/v1/product/add-product
        ↓
4. View My Products: GET /api/v1/product/my-products
        ↓
5. (Wait for admin approval)
        ↓
6. Products appear in: GET /api/v1/product
```

### User Journey (Customer - Guest)

```
1. Browse Products: GET /api/v1/product
        ↓
2. View Product: GET /api/v1/product/:productId
        ↓
3. Place Order: POST /api/v1/orders
        ↓
4. Track Order: POST /api/v1/orders/track
   (with orderId + mobile)
```

### User Journey (Customer - Registered)

```
1. Login/Register: POST /api/v1/customers/login
        ↓
2. Register Device: POST /api/v1/customers/register-device
        ↓
3. Place Order: POST /api/v1/orders
        ↓
4. View My Orders: GET /api/v1/orders/my-orders
        ↓
5. Receive Push Notifications when status changes
```

### User Journey (Admin)

```
1. Login: POST /api/v1/users/login (as admin)
        ↓
2. Register Device: POST /api/v1/notifications/register-device
        ↓
3. View All Products: GET /api/v1/product/admin/all-products
        ↓
4. Approve/Reject Products:
   - PATCH /api/v1/product/admin/:productId/approve
   - PATCH /api/v1/product/admin/:productId/reject
        ↓
5. View All Orders: GET /api/v1/orders/admin/all-orders
        ↓
6. Update Order Status: PATCH /api/v1/orders/admin/:orderId/status
        ↓
7. Manage Discounts:
   - POST /api/v1/discounts/global
   - POST /api/v1/discounts/category
   - POST /api/v1/discounts/product
        ↓
8. Receive Push Notifications when new orders arrive
```

---

## Implementation Checklist

### Authentication
- [ ] Implement User Registration form with avatar upload
- [ ] Implement User Login with username/email + password
- [ ] Implement Customer Registration/Login with phone number
- [ ] Implement Token Refresh logic
- [ ] Implement Logout functionality
- [ ] Store tokens securely (HTTP-only cookies)

### Products
- [ ] Implement Product Listing page (GET /api/v1/product)
- [ ] Implement Product Search and Filters
- [ ] Implement Add Product form with image upload
- [ ] Implement My Products page (GET /api/v1/product/my-products)
- [ ] Implement Product Update functionality
- [ ] Implement Product Delete functionality
- [ ] Implement Admin Product Approval Dashboard
- [ ] Implement Product Status filtering (pending/active/rejected)

### Orders
- [ ] Implement Order Creation form
- [ ] Implement Order Tracking page
- [ ] Implement Guest Login with mobile
- [ ] Implement Customer My Orders page
- [ ] Implement Admin Order Management Dashboard
- [ ] Implement Order Status Update functionality

### Discounts
- [ ] Implement Discount Listing page
- [ ] Implement Active Discounts display
- [ ] Implement Admin Discount Creation
- [ ] Implement Admin Discount Update
- [ ] Implement Admin Discount Delete

### Notifications
- [ ] Set up Firebase project
- [ ] Integrate Firebase SDK in frontend
- [ ] Implement Admin Device Registration
- [ ] Implement Customer Device Registration
- [ ] Handle Push Notifications in frontend
- [ ] Test Notification Delivery

### Security
- [ ] Implement Password Change functionality
- [ ] Implement Account Details Update
- [ ] Implement Avatar/Cover Image upload
- [ ] Protect sensitive endpoints with JWT verification

---

## Summary

This API documentation provides comprehensive details about all endpoints in your BrandBackend application. Each endpoint includes:

- Full endpoint URL and HTTP method
- Authentication requirements
- Request format and parameters
- Response format with examples
- Error handling information
- Connection to other endpoints
- Real-time notification details (where applicable)

Use this document as a reference when implementing your frontend application. For any questions or clarifications, refer to the specific endpoint details above.
