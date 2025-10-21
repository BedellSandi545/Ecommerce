// Currency formatting
export const formatCurrency = (amount, currency = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
  }).format(amount);
};

// Generate unique IDs (useful for temporary cart items, etc.)
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
};

// Validate email format (backup validation)
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Calculate discount percentage
export const calculateDiscount = (originalPrice, salePrice) => {
  if (originalPrice <= 0 || salePrice < 0) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

// Slugify product names for URLs (e.g., "iPhone 15 Pro" → "iphone-15-pro")
export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim("-");
};

// Calculate estimated delivery date
export const getEstimatedDelivery = (daysToAdd = 5) => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
