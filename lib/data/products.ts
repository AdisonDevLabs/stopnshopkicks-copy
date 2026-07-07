// lib/data/products.ts

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  description: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "New Balance 9060 Brown/Tan", //[cite: 9]
    price: 4800, //[cite: 9]
    image: "/brand-logo.jpeg", //[cite: 9]
    images: ["/brand-logo.jpeg"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.8, //[cite: 9]
    reviews: 142, //[cite: 9]
    sizes: ["39", "40", "41", "42", "43"], //[cite: 9]
    colors: ["Brown", "Tan"], //[cite: 9]
    isNewArrival: true, //[cite: 9]
    description: "Distinctive New Balance 9060 silhouette featuring a rich brown and tan colorway with premium suede and breathable mesh overlays." //[cite: 9]
  },
  {
    id: "p2",
    name: "Nike Shox TL White/Black", //[cite: 9]
    price: 4500, //[cite: 9]
    originalPrice: 5200, //[cite: 9]
    image: "/2.png", //[cite: 9]
    images: ["/2.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.7, //[cite: 9]
    reviews: 98, //[cite: 9]
    sizes: ["39", "40", "41", "42"], //[cite: 9]
    colors: ["White", "Black"], //[cite: 9]
    isFlashDeal: true, //[cite: 9]
    description: "Classic Nike Shox TL offering mechanical cushioning with a clean white upper and bold black contrast detailing." //[cite: 9]
  },
  {
    id: "p3",
    name: "Nike Air Force 1 'The North Face'", //[cite: 9]
    price: 4200, //[cite: 9]
    image: "/3.png", //[cite: 9]
    images: ["/3.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.9, //[cite: 9]
    reviews: 210, //[cite: 9]
    sizes: ["40", "41", "42", "43", "44"], //[cite: 9]
    colors: ["Brown", "White"], //[cite: 9]
    isBestSeller: true, //[cite: 9]
    description: "Unique custom Air Force 1 featuring The North Face branding across the heel and a versatile earthy brown and white color block design." //[cite: 9]
  },
  {
    id: "p4",
    name: "Air Jordan 3 Black Stitch", //[cite: 9]
    price: 4800, //[cite: 9]
    image: "/4.png", //[cite: 9]
    images: ["/4.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.9, //[cite: 9]
    reviews: 156, //[cite: 9]
    sizes: ["39", "40", "41", "42", "43"], //[cite: 9]
    colors: ["Black", "White"], //[cite: 9]
    isNewArrival: true, //[cite: 9]
    description: "Sleek all-black Air Jordan 3 elevated by striking contrast white stitching details throughout the premium upper." //[cite: 9]
  },
  {
    id: "p5",
    name: "Nike Air Max 95 Camo Orange", //[cite: 9]
    price: 4500, //[cite: 9]
    image: "/5.png", //[cite: 9]
    images: ["/5.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.6, //[cite: 9]
    reviews: 75, //[cite: 9]
    sizes: ["38", "39", "40", "41"], //[cite: 9]
    colors: ["Black", "Orange", "Camo"], //[cite: 9]
    description: "Bold Nike Air Max 95 combining stealthy black panels with vibrant orange lace loops and a distinctive camouflage print side stripe." //[cite: 9]
  },
  {
    id: "p6",
    name: "Nike Dunk Low Black/Grey", //[cite: 9]
    price: 4000, //[cite: 9]
    image: "/6.png", //[cite: 9]
    images: ["/6.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.8, //[cite: 9]
    reviews: 130, //[cite: 9]
    sizes: ["40", "41", "42", "43", "44"], //[cite: 9]
    colors: ["Black", "Grey"], //[cite: 9]
    isBestSeller: true, //[cite: 9]
    description: "Essential everyday Nike Dunk Low in a versatile black and grey colorway, featuring durable overlays and a classic skate-inspired profile." //[cite: 9]
  },
  {
    id: "p7",
    name: "Air Jordan 11 Cherry", //[cite: 9]
    price: 5500, //[cite: 9]
    image: "/7.png", //[cite: 9]
    images: ["/7.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.9, //[cite: 9]
    reviews: 88, //[cite: 9]
    sizes: ["40", "41", "42", "43", "44"], //[cite: 9]
    colors: ["White", "Red"], //[cite: 9]
    isFlashDeal: true, //[cite: 9]
    description: "The iconic Air Jordan 11 'Cherry' returns with its signature vibrant red patent leather mudguard and crisp white upper." //[cite: 9]
  },
  {
    id: "p8",
    name: "Vans Knu Skool Checkerboard", //[cite: 9]
    price: 3500, //[cite: 9]
    image: "/8.png", //[cite: 9]
    images: ["/8.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.7, //[cite: 9]
    reviews: 115, //[cite: 9]
    sizes: ["40", "41", "42", "43", "44"], //[cite: 9]
    colors: ["Black", "White"], //[cite: 9]
    isNewArrival: true, //[cite: 9]
    description: "A modern, chunky take on a classic skate shoe. The Vans Knu Skool features an oversized 3D sidestripe and bold checkerboard fat laces." //[cite: 9]
  },
  {
    id: "p9",
    name: "Nike Dunk Low Pink/White", //[cite: 9]
    price: 4000, //[cite: 9]
    image: "/9.png", //[cite: 9]
    images: ["/9.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.7, //[cite: 9]
    reviews: 102, //[cite: 9]
    sizes: ["38", "39", "40", "41", "42"], //[cite: 9]
    colors: ["Pink", "White"], //[cite: 9]
    description: "Stand out with this vibrant Nike Dunk Low featuring a bright pink and white color block design, perfect for any fresh sneaker rotation." //[cite: 9]
  },
  {
    id: "p10",
    name: "Air Jordan 4 Sail/Brown", //[cite: 9]
    price: 5000, //[cite: 9]
    image: "/10.png", //[cite: 9]
    images: ["/10.png"], //[cite: 9]
    category: "Sneakers", //[cite: 9]
    rating: 4.9, //[cite: 9]
    reviews: 180, //[cite: 9]
    sizes: ["40", "41", "42", "43", "44"], //[cite: 9]
    colors: ["White", "Brown"], //[cite: 9]
    isBestSeller: true, //[cite: 9]
    description: "Premium Air Jordan 4 featuring a clean sail upper complemented by subtle earthy brown accents on the eyelets and midsole detailing." //[cite: 9]
  }
];

export const getBestSellers = () => products.filter((p) => p.isBestSeller); //[cite: 9]
export const getNewArrivals = () => products.filter((p) => p.isNewArrival); //[cite: 9]
export const getFlashDeals = () => products.filter((p) => p.isFlashDeal); //[cite: 9]
export const getProductById = (id: string) => products.find((p) => p.id === id); //[cite: 9]

export const colorMap: Record<string, string> = {
  'Black': '#000000', //[cite: 9]
  'White': '#ffffff', //[cite: 9]
  'Red': '#ff0000', //[cite: 9]
  'Blue': '#0000ff', //[cite: 9]
  'Pink': '#ffc0cb', //[cite: 9]
  'Tan': '#d2b48c', //[cite: 9]
  'Grey': '#808080', //[cite: 9]
  'Olive': '#808000', //[cite: 9]
  'Green': '#008000', //[cite: 9]
  'Brown': '#8b4513', //[cite: 9]
  'Orange': '#ffa500', //[cite: 9]
  'Camo': 'linear-gradient(45deg, #4b5320, #808000, #556b2f)' //[cite: 9]
};

export const sizeGuideData = [
  {eu: 38, uk: 5, us: 6, cm: 23.5}, //[cite: 9]
  {eu: 39, uk: 6, us: 7, cm: 24.5}, //[cite: 9]
  {eu: 40, uk: 6.5, us: 7.5, cm: 25.0}, //[cite: 9]
  {eu: 41, uk: 7, us: 8, cm: 26.0}, //[cite: 9]
  {eu: 42, uk: 8, us: 9, cm: 27.0}, //[cite: 9]
  {eu: 43, uk: 9, us: 10, cm: 28.0}, //[cite: 9]
  {eu: 44, uk: 10, us: 11, cm: 29.0} //[cite: 9]
];