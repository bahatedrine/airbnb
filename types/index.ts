export interface Property {
  id: string;
  slug: string;
  title: string;
  suburb: string;
  type: string;
  pricePerNight: number;
  priceMax: number;
  description: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  wifi: boolean;
  parking: boolean;
  securityLevel: 'Standard' | 'High' | 'Maximum';
  distanceFromCenter: string;
  hostRating: number;
  reviewCount: number;
  instantBooking: boolean;
  amenities: string[];
  images: string[];
  featured: boolean;
}

export interface Neighborhood {
  name: string;
  slug: string;
  description: string;
  propertyCount: number;
  priceRange: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
  stayLocation: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export type PaymentMethod = 'mobile_money' | 'card';

export type MobileMoneyProvider = 'mtn' | 'airtel';

export interface BookingDetails {
  bookingId: string;
  propertyId: string;
  propertyTitle: string;
  propertySlug: string;
  propertyImage: string;
  suburb: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  mobileMoneyProvider?: MobileMoneyProvider;
  phoneNumber?: string;
  cardLast4?: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}
