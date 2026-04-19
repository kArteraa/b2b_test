export type ProductCategory = "digital-keys" | "gift-cards" | "top-ups";

export interface CategoryTab {
  id: ProductCategory;
  label: string;
}

export const categories: CategoryTab[] = [
  { id: "digital-keys", label: "Digital Keys" },
  { id: "gift-cards", label: "Gift Cards" },
  { id: "top-ups", label: "Top-Ups" },
];

export interface Product {
  name: string;
  region: string;
  image: string;
  inStock: boolean;
  category: ProductCategory;
}

export const products: Product[] = [
  {
    name: "Microsoft Office 2024 Pro Plus",
    region: "Global",
    image: "/images/products/product-1.svg",
    inStock: true,
    category: "digital-keys",
  },
  {
    name: "Windows 11 Pro Key",
    region: "Global",
    image: "/images/products/product-2.svg",
    inStock: true,
    category: "digital-keys",
  },
  {
    name: "Adobe Creative Cloud 1Y",
    region: "US / EU",
    image: "/images/products/product-3.svg",
    inStock: true,
    category: "digital-keys",
  },
  {
    name: "Steam Gift Card $50",
    region: "Global",
    image: "/images/products/product-1.svg",
    inStock: true,
    category: "gift-cards",
  },
  {
    name: "PlayStation Store $100",
    region: "US",
    image: "/images/products/product-2.svg",
    inStock: true,
    category: "gift-cards",
  },
  {
    name: "Nintendo eShop €50",
    region: "Global",
    image: "/images/products/product-3.svg",
    inStock: true,
    category: "gift-cards",
  },
  {
    name: "Mobile Legends Diamonds",
    region: "Global",
    image: "/images/products/product-1.svg",
    inStock: true,
    category: "top-ups",
  },
  {
    name: "PUBG Mobile UC",
    region: "Global",
    image: "/images/products/product-2.svg",
    inStock: true,
    category: "top-ups",
  },
  {
    name: "Genshin Impact Genesis Crystals",
    region: "Global",
    image: "/images/products/product-3.svg",
    inStock: true,
    category: "top-ups",
  },
];
