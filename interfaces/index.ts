export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
}

export interface CardProps {
  title: string;
  location: string;
  price: number;
  rating: number;
  beds: number;
  baths: number;
  guests: number;
  amenities?: string[];
  onClick?: () => void;
}

export interface Address {
  state: string;
  city: string;
  country: string;
}

export interface Offers {
  bed: string;
  shower: string;
  occupants: string;
}

export interface PropertyProps {
  id?: number;
  name: string;
  address: Address;
  rating: number;
  category: string[];
  price: number;
  offers: Offers;
  image: string;
  discount: string;
  description: string;
  amenities?: string[];
  reviewCount?: number;
   location: {
    city?: string;
    address?: string;
    country?: string;
  };
  host?: {
    name: string;
    isSuperhost: boolean;
    avatarUrl: string;
    description?: string;
    joinDate?: string;
  };
}

export interface PillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export interface LayoutProps {
  children: React.ReactNode;
}

export interface ReviewProps {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date?: string;
}

export type RequestProps = {
  prompt: string;
}


// Property API response interfaces
export interface Platform {
  airbnb_property_id: string;
  homeaway_property_id: string | null;
}

export interface Property {
  accommodates: number;
  adr: number;
  airbnb_property_id: string;
  bathrooms: number;
  bedrooms: number;
  days_available: number;
  homeaway_property_id: string | null;
  id: string;
  img_cover: string;
  latitude: number;
  longitude: number;
  m_homeaway_property_id: string;
  occ: number;
  platforms: Platform;
  property_type: string;
  rating: number;
  revenue: number;
  reviews: number;
  room_type: string;
  title: string;
}

export interface AreaInfoIds {
  city: number;
  country: number;
  state: number;
}

export interface AreaInfoNames {
  city: string;
  country: string;
  state: string;
}

export interface AreaInfoGeomCode {
  city: string;
  country: string;
  state: string;
}

export interface AreaInfo {
  geom: {
    code: AreaInfoGeomCode;
  };
  id: AreaInfoIds;
  name: AreaInfoNames;
}

export interface PropertyApiResponse {
  area_info: AreaInfo;
  listings_limited: boolean;
  listings_returned: number;
  properties: Property[];
}

export interface ApiRequestParams {
  location: string;
  currency?: string;
}