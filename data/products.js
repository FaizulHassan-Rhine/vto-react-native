/**
 * Mirrors default catalog from vto/lib/productStorage.js (getDefaultProductsData).
 * Images load from your deployed Next.js site — set EXPO_PUBLIC_SITE_URL in .env
 */

const DEFAULT_ORIGIN =
  process.env.EXPO_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://vto-rose.vercel.app";

export function getImageBaseUrl() {
  return DEFAULT_ORIGIN;
}

export function resolveImageUri(path) {
  if (path.startsWith("http")) return path;
  return `${getImageBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getProductSlug(title, id) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `${base}-${id}` : String(id);
}

export const CATEGORIES = [
  "All",
  "T-Shirts",
  "Jeans",
  "Dresses",
  "Jackets",
  "Shoes",
];

export const DEFAULT_PRODUCTS = [
  {
    id: 1,
    title: "Black T-Shirt",
    brand: "Urban Style",
    description:
      "A timeless classic white t-shirt made from premium cotton. Perfect for everyday wear.",
    price: "$29.99",
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    images: ["/dress/t-shirt-1.png"],
    status: "active",
  },
  {
    id: 2,
    title: "Slim Fit Jeans",
    brand: "Denim Co",
    description: "Modern slim fit jeans with stretch fabric for comfort and style.",
    price: "$79.99",
    category: "Jeans",
    sizes: ["M", "L", "XL"],
    images: ["/dress/jeans.png"],
    status: "active",
  },
  {
    id: 3,
    title: "Summer Dress",
    brand: "Fashion House",
    description: "Lightweight and breezy summer dress perfect for warm weather.",
    price: "$59.99",
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    images: ["/dress/dress-1.png"],
    status: "active",
  },
  {
    id: 4,
    title: "Elegant Evening Dress",
    brand: "Premium Wear",
    description: "Stunning evening dress perfect for special occasions.",
    price: "$199.99",
    category: "Dresses",
    sizes: ["S", "M", "L", "XL"],
    images: ["/dress/dress-2.png"],
    status: "active",
  },
  {
    id: 5,
    title: "Casual Summer Dress",
    brand: "Fashion House",
    description: "Comfortable and stylish casual dress for everyday wear.",
    price: "$49.99",
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    images: ["/dress/dress-3.png"],
    status: "active",
  },
  {
    id: 6,
    title: "Designer Dress",
    brand: "Premium Wear",
    description: "Elegant designer dress with modern fit and style.",
    price: "$149.99",
    category: "Dresses",
    sizes: ["S", "M", "L"],
    images: ["/dress/dress-4.png"],
    status: "active",
  },
  {
    id: 7,
    title: "Classic T-Shirt",
    brand: "Urban Style",
    description: "Comfortable cotton t-shirt for casual occasions.",
    price: "$24.99",
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    images: ["/dress/t-shirt-2.png"],
    status: "active",
  },
  {
    id: 8,
    title: "Premium T-Shirt",
    brand: "Urban Style",
    description: "High-quality premium t-shirt with superior comfort.",
    price: "$34.99",
    category: "T-Shirts",
    sizes: ["S", "M", "L", "XL"],
    images: ["/dress/t-shirt-3.png"],
    status: "active",
  },
  {
    id: 9,
    title: "Stylish Dress",
    brand: "Fashion House",
    description: "Beautiful and stylish dress for any occasion.",
    price: "$69.99",
    category: "Dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/dress/dress-5.png"],
    status: "active",
  },
];

export function getActiveProducts() {
  return DEFAULT_PRODUCTS.filter((p) => p.status === "active");
}

export function getProductById(id) {
  return DEFAULT_PRODUCTS.find((p) => p.id === id);
}
