// Order statuses
export const ORDER_STATUS = {
  PENDING: "pending",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

// User roles
export const USER_ROLES = {
  CUSTOMER: "customer",
  ADMIN: "admin",
};

// Product categories (you can expand this later)
export const PRODUCT_CATEGORIES = {
  ELECTRONICS: "electronics",
  CLOTHING: "clothing",
  BOOKS: "books",
  HOME: "home",
  SPORTS: "sports",
};

// API response messages
export const MESSAGES = {
  SUCCESS: {
    USER_CREATED: "User created successfully",
    LOGIN_SUCCESS: "Login successful",
    PRODUCT_CREATED: "Product created successfully",
  },
  ERROR: {
    INVALID_EMAIL: "Please provide a valid email address",
    WEAK_PASSWORD: "Password must be at least 8 characters long",
    USER_NOT_FOUND: "User not found",
    UNAUTHORIZED: "Access denied",
  },
};
