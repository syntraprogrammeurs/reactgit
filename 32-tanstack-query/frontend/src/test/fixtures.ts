import type { Product } from "../features/products/types";

// Vaste testgegevens. De echte producten komen uit de API.
export const products: Product[] = [
  {
    id: 1,
    name: "Gaming Mouse",
    category: "Muizen",
    categoryId: 1,
    priceInCents: 4999,
    image: "/images/gaming-mouse.svg",
    stock: 12,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Toetsenborden",
    categoryId: 2,
    priceInCents: 8999,
    image: "/images/mechanical-keyboard.svg",
    stock: 5,
  },
  {
    id: 3,
    name: "Wireless Headset",
    category: "Headsets",
    categoryId: 3,
    priceInCents: 7999,
    image: "/images/wireless-headset.svg",
    stock: 0,
  },
  {
    id: 4,
    name: "27 inch Monitor",
    category: "Monitoren",
    categoryId: 4,
    priceInCents: 24999,
    image: "/images/monitor-27.svg",
    stock: 3,
  },
  {
    id: 5,
    name: "Gaming Laptop",
    category: "Laptops",
    categoryId: 5,
    priceInCents: 129999,
    image: "/images/gaming-laptop.svg",
    stock: 2,
  },
  {
    id: 6,
    name: "USB-C Hub",
    category: "Accessoires",
    categoryId: 6,
    priceInCents: 3499,
    image: "/images/usb-c-hub.svg",
    stock: 20,
  },
];
