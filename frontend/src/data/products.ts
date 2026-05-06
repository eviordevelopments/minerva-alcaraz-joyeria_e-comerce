export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  primaryImage: string;
  secondaryImage?: string;
  category: string;
  sku: string;
  orderStatus?: string;
  isCustom?: boolean;
}

export interface Album {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  productIds: string[];
}

export const ALL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Anillo de Oro 18k",
    price: 15000,
    description: "Un anillo elegante de oro puro.",
    primaryImage: "/images/products/anillos-piedras/DSCF5179.JPG",
    category: "Anillos",
    sku: "AN-001"
  },
  // ... more products (I'll add a few representative ones)
];

export const PERSONAL_ORDERS: Product[] = [
  {
    id: "po1",
    name: "Anillo de Compromiso 'Luz de Luna'",
    price: 45000,
    description: "Pieza única con esmeralda central y pavé de diamantes.",
    primaryImage: "/images/products/eterea/Minerva 2-12.jpg",
    category: "Anillos",
    sku: "PO-2026-001",
    orderStatus: "En Diseño",
    isCustom: true
  },
  {
    id: "po2",
    name: "Dije Corazón Geométrico",
    price: 12000,
    description: "Oro rosa de 14k con grabado láser personalizado.",
    primaryImage: "/images/products/chai/CHAI-10.JPG",
    category: "Collares",
    sku: "PO-2026-002",
    orderStatus: "Listo para Envío",
    isCustom: true
  }
];

export const SPECIAL_ALBUMS: Album[] = [
  {
    id: "a1",
    name: "Elegancia Nupcial",
    description: "Una selección curada para el día más especial de tu vida.",
    coverImage: "/images/products/eterea/Minerva2-8.JPG",
    productIds: ["p1"]
  },
  {
    id: "a2",
    name: "Esencialismo",
    description: "Piezas minimalistas que definen un estilo atemporal.",
    coverImage: "/images/products/chai/CHAI-3.JPG",
    productIds: ["p1"]
  }
];
