// lib/data/testimonials.ts

export interface Testimonial {
  id: string | number;
  name: string;
  location?: string;
  rating: number;
  text: string;
  product?: string;
  profile: string;
  date?: string;
  purchased?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John M. – Nairobi",
    location: "Nairobi",
    rating: 5,
    text: "The New Balance 9060s are exactly as described! I really appreciated the pay on delivery option here in the CBD. Makes shopping so much safer. Highly recommend Stop N Shop Kicks!", //[cite: 11]
    product: "New Balance 9060 Brown/Tan", //[cite: 11]
    profile: "https://picsum.photos/seed/john/150/150", //[cite: 11]
  },
  {
    id: 2,
    name: "Sarah K. – Nairobi",
    location: "Nairobi",
    rating: 5,
    text: "Got the Nike Air Force 1 The North Face and they are perfect for my weekend outfits. Super easy order process via WhatsApp and I paid only after checking the item. Trusted plug!", //[cite: 11]
    product: "Nike Air Force 1 'The North Face'", //[cite: 11]
    profile: "https://picsum.photos/seed/sarah/150/150", //[cite: 11]
  },
  {
    id: 3,
    name: "David O. – Nairobi",
    location: "Nairobi",
    rating: 5,
    text: "The Air Jordan 4 Sail/Brown quality is top tier. Stop N Shop Kicks is definitely my go-to plug for sneakers in Nairobi. Fast service and legit pay on delivery in the CBD.", //[cite: 11]
    product: "Air Jordan 4 Sail/Brown", //[cite: 11]
    profile: "https://picsum.photos/seed/david/150/150", //[cite: 11]
  },
];

export const productReviews: Testimonial[] = [
  {
    id: 1,
    name: "Faith N.",
    location: "Nairobi",
    rating: 5,
    date: "2 days ago", //[cite: 11]
    text: "The Nike Shox TL White/Black quality is amazing. Customer service on WhatsApp is super fast and I love the pay on delivery option within Nairobi CBD.", //[cite: 11]
    purchased: true, //[cite: 11]
    product: "Nike Shox TL White/Black", //[cite: 11]
    profile: "https://picsum.photos/seed/faith/150/150", //[cite: 11]
  },
  {
    id: 2,
    name: "Mike O.",
    location: "Nairobi",
    rating: 5,
    date: "1 week ago", //[cite: 11]
    text: "Trusted plug for sure. These Air Jordan 11 Cherry are clean and the delivery within Nairobi was very smooth. Paid after I confirmed the quality.", //[cite: 11]
    purchased: true, //[cite: 11]
    product: "Air Jordan 11 Cherry", //[cite: 11]
    profile: "https://picsum.photos/seed/mike/150/150", //[cite: 11]
  },
];

export const reviewAvatars = [
  "https://picsum.photos/seed/user1/100/100", //[cite: 11]
  "https://picsum.photos/seed/user2/100/100", //[cite: 11]
  "https://picsum.photos/seed/user3/100/100" //[cite: 11]
];

export const reviewStats = {
  averageRating: "4.9/5 Average Rating", //[cite: 11]
  totalCustomers: "2,000+ Happy Customers" //[cite: 11]
};