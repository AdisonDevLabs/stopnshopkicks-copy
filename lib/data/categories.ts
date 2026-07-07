// lib/data/categories.ts

export interface Category {
  name: string;
  slug: string;
  label?: string;
  image: string;
  span?: string;
}

export const categories: Category[] = [
  {
    name: "SNEAKERS",
    slug: "sneakers",
    label: "Premium Kicks",
    image: "/brand-logo.jpeg", //[cite: 10]
    span: "md:col-span-1",
  },
  {
    name: "CASUAL",
    slug: "casual",
    label: "Everyday Wear",
    image: "/8.png", //[cite: 10]
    span: "md:col-span-1",
  },
  {
    name: "NEW ARRIVALS",
    slug: "new-arrivals",
    label: "Fresh Drops",
    image: "/4.png", //[cite: 10]
    span: "md:col-span-1",
  },
];

export const heroCategories = categories.slice(0, 5); //[cite: 10]

export const discoveryChips = [
  { id: 'trending', label: '🔥 Trending', context: 'Trending Styles' }, //[cite: 10]
  { id: 'best-sellers', label: '💯 Best Sellers', context: 'Best Sellers' }, //[cite: 10]
  { id: 'just-dropped', label: '🆕 Just Dropped', context: 'New Arrivals' }, //[cite: 10]
  { id: 'sneakers', label: '👟 Sneakers', context: 'Premium Kicks' }, //[cite: 10]
  { id: 'casual', label: '🛹 Casual Kicks', context: 'Smart Everyday Wear' }, //[cite: 10]
];

export const filterCategories = ['All', 'Sneakers', 'Casual', 'New Arrivals']; //[cite: 10]

export const searchSuggestions = ['New Balance 9060 Brown/Tan', 'Nike Shox TL White/Black', 'Nike Air Force 1 The North Face', 'Air Jordan 3 Black Stitch', 'Air Jordan 11 Cherry']; //[cite: 10]

export const navSearchSuggestions = ['Sneakers', 'Casual', 'New Arrivals']; //[cite: 10]

export const navLinksData = [
  { label: "Shop", href: "/shop", baseTextClass: "text-white", hoverTextClass: "hover:text-[#C6FF00]", underlineClass: "bg-[#C6FF00]", isLive: false }, //[cite: 10]
  { label: "New Drops", href: "/shop?category=new-arrivals", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false }, //[cite: 10]
  { label: "Trending", href: "/shop?category=trending", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false }, //[cite: 10]
  { label: "Offers", href: "/shop?category=offers", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-[#FF0000]", underlineClass: "bg-[#FF0000]", isLive: true }, //[cite: 10]
];

export const priceRanges = ['Under 4000', '4000 - 5000', 'Over 5000']; //[cite: 10]

export const filterSizes = ['38', '39', '40', '41', '42', '43', '44']; //[cite: 10]