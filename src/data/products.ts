// src/data/products.ts

// NEW IMPORTS for Product images from src/assets - ensure these paths are correct
import chair1 from "@/assets/chair1.png";
import chair2 from "@/assets/chair2.png";
import chair3 from "@/assets/chair3.png";
import sofa1 from "@/assets/sofa1.png";
import sofa2 from "@/assets/sofa2.png";
import tableChair1 from "@/assets/table-chair1.png";
import tableChair2 from "@/assets/table-chair2.png";
import tableChair3 from "@/assets/table-chair3.png";
import bedroomImage from "@/assets/bedroom-category.jpg";

export const allAvailableProducts = [
  {
    id: "syltherine-chair", // Unique string ID
    name: "Syltherine Chair",
    price: 2500000,
    originalPrice: 3500000,
    rating: 4.0,
    reviewCount: 7,
    description: "A stylish and comfortable chair perfect for any cafe or modern living space. Features a sturdy design and premium upholstery.",
    sku: "CH001",
    category: "Chairs",
    tags: ["Chair", "Cafe", "Modern", "Seating"],
    images: [
      chair1,
      chair3,
      sofa1, // Using another existing image as a variant view
    ],
    mainImage: chair1, // For ProductCard and quick display
    sizes: ["S", "M", "L"],
    colors: ["Green", "Gray", "Blue"],
    discount: 30
  },
  {
    id: "leviosa-dining-table", // Unique string ID
    name: "Leviosa Dining Table",
    price: 15000000,
    originalPrice: 18000000,
    rating: 4.5,
    reviewCount: 12,
    description: "An elegant dining table set designed for comfortable family meals. Crafted from high-quality wood with a smooth finish.",
    sku: "DT002",
    category: "Dining Sets",
    tags: ["Dining", "Table", "Wood", "Family"],
    images: [
      tableChair1,
      tableChair3,
      chair1, // Using another existing image as a variant view
    ],
    mainImage: tableChair1,
    sizes: ["Small", "Medium", "Large"],
    colors: ["Brown", "White"],
    discount: 17 // (18M - 15M) / 18M approx
  },
  {
    id: "lolito-sofa", // Unique string ID
    name: "Lolito Sofa",
    price: 7000000,
    originalPrice: 14000000, // Added originalPrice for consistency with Home.tsx
    rating: 4.3,
    reviewCount: 8,
    description: "Luxury big sofa. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    sku: "SOFA003",
    category: "Sofas",
    tags: ["Sofa", "Living Room", "Comfort"],
    images: [
      sofa1,
      sofa2,
    ],
    mainImage: sofa1,
    sizes: ["XL"],
    colors: ["Cream", "Dark Gray"],
    discount: 50 // (14M - 7M) / 14M
  },
  {
    id: "respira-bar-table", // Unique string ID
    name: "Respira Bar Table",
    price: 500000,
    originalPrice: null,
    rating: 3.8,
    reviewCount: 4,
    description: "Outdoor bar table. Perfect for your patio or balcony.",
    sku: "BRT004",
    category: "Tables",
    tags: ["Table", "Outdoor", "Bar"],
    images: [
      tableChair3,
      tableChair2,
    ],
    mainImage: tableChair3,
    isNew: true, // Added for consistency with Home.tsx
    sizes: ["Standard"],
    colors: ["Black", "White"]
  },
  // Adding more generic products to fill the shop if needed, using existing image assets
  {
    id: "cozy-armchair",
    name: "Cozy Armchair",
    price: 1800000,
    description: "A comfortable armchair for your reading nook.",
    mainImage: chair2,
    images: [chair2, chair1],
    category: "Chairs",
    tags: ["Chair", "Comfort"],
    rating: 4.2,
    reviewCount: 5,
    sku: "CH005",
    sizes: ["M", "L"],
    colors: ["Grey", "Brown"]
  },
  {
    id: "modern-sectional-sofa",
    name: "Modern Sectional Sofa",
    price: 12000000,
    description: "Spacious and modern sectional sofa.",
    mainImage: sofa2,
    images: [sofa2, sofa1],
    category: "Sofas",
    tags: ["Sofa", "Living Room", "Large"],
    rating: 4.7,
    reviewCount: 15,
    sku: "SOFA006",
    sizes: ["Large"],
    colors: ["Blue", "Cream"]
  },
  {
    id: "minimalist-side-table",
    name: "Minimalist Side Table",
    price: 800000,
    description: "Simple and elegant side table.",
    mainImage: tableChair2,
    images: [tableChair2, tableChair1],
    category: "Tables",
    tags: ["Table", "Minimalist"],
    rating: 4.1,
    reviewCount: 3,
    sku: "ST007",
    sizes: ["Small"],
    colors: ["White", "Black"]
  },
  {
    id: "elegant-bedroom-set",
    name: "Elegant Bedroom Set",
    price: 20000000,
    description: "Complete bedroom set for a luxurious feel.",
    mainImage: bedroomImage, // Assuming bedroomImage is defined in your assets
    images: [bedroomImage, sofa2, chair3], // Reusing for variants
    category: "Bedroom",
    tags: ["Bedroom", "Set", "Luxury"],
    rating: 4.9,
    reviewCount: 20,
    sku: "BDS008",
    sizes: ["Standard"],
    colors: ["Dark Wood", "Light Wood"]
  }
];

// Placeholder for images not directly part of a product, if needed.
// bedroomImage is assumed to be defined globally or passed.
// For now, I'm just importing necessary product images directly.

// You would also define this interface globally if many components use it
export interface ProductType {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number | null;
  image?: string; // For ProductCard compatibility
  mainImage: string; // The primary image for product listings
  images: string[]; // All images for the single product view
  isNew?: boolean;
  discount?: number;
  rating: number;
  reviewCount: number;
  sku: string;
  category: string;
  tags: string[];
  sizes?: string[];
  colors?: string[];
}