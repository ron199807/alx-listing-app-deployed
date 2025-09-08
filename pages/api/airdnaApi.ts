import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

// Define types for the Airbnb API response
interface AirbnbProperty {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  beds: number;
  baths: number;
  guests: number;
  amenities: string[];
  // Add other properties based on the actual API response
}

interface AirbnbApiResponse {
  data?: {
    properties?: any[]; // This will be more specific based on actual response
    // Add other response fields based on API documentation
  };
  status: string;
  message?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Make request to Airbnb API
    const response = await axios.get('https://airbnb19.p.rapidapi.com/api/v1/searchProperty', {
      headers: {
        'x-rapidapi-key': process.env.RAPIDAPI_KEY || 'b20cd4d469mshc3e32cd563346cdp1c1b09jsn4dee0f754219',
        'x-rapidapi-host': 'airbnb19.p.rapidapi.com',
      },
      params: {
        // Add required parameters based on Airbnb API documentation
        category: 'TENTS',
        totalRecords: 20,
        currency: 'USD',
        // Add other parameters as needed
      }
    });

    // Transform the Airbnb API response to match your Property interface
    const properties: AirbnbProperty[] = transformAirbnbResponse(response.data);

    res.status(200).json(properties);
  } catch (error) {
    console.error('Airbnb API error:', error);
    
    // Fallback to mock data if API fails
    const mockProperties = getMockProperties();
    res.status(200).json(mockProperties);
    
    // Alternatively, you can return an error:
    res.status(500).json({ 
      message: 'Failed to fetch properties',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

// Function to transform Airbnb API response to your Property interface
function transformAirbnbResponse(data: any): AirbnbProperty[] {
  // This is a placeholder - you'll need to adjust this based on the actual API response structure
  try {
    if (data?.data?.properties) {
      return data.data.properties.map((property: any) => ({
        id: property.id || property.listingId || Math.random().toString(),
        title: property.title || property.name || 'Unknown Property',
        location: property.location || property.city || 'Unknown Location',
        price: property.price?.rate || property.price?.amount || 0,
        rating: property.rating || property.reviewScore || 0,
        beds: property.beds || property.bedrooms || 0,
        baths: property.baths || property.bathrooms || 0,
        guests: property.guests || property.accommodates || 0,
        amenities: property.amenities || []
      }));
    }
  } catch (error) {
    console.error('Error transforming Airbnb response:', error);
  }
  
  // Return mock data if transformation fails
  return getMockProperties();
}

// Mock data fallback
function getMockProperties(): AirbnbProperty[] {
  return [
    {
      id: '1',
      title: 'Luxury Beach Villa',
      location: 'Maldives',
      price: 350,
      rating: 4.8,
      beds: 3,
      baths: 2,
      guests: 6,
      amenities: ['Pool', 'Ocean View', 'WiFi']
    },
    {
      id: '2',
      title: 'Mountain Cabin Retreat',
      location: 'Swiss Alps',
      price: 220,
      rating: 4.6,
      beds: 2,
      baths: 1,
      guests: 4,
      amenities: ['Fireplace', 'Mountain View', 'Hot Tub']
    },
    {
      id: '3',
      title: 'Urban Loft Apartment',
      location: 'New York City',
      price: 180,
      rating: 4.7,
      beds: 1,
      baths: 1,
      guests: 2,
      amenities: ['City View', 'Modern Kitchen', 'Gym Access']
    },
    {
      id: '4',
      title: 'Desert Oasis Tent',
      location: 'Sahara Desert',
      price: 120,
      rating: 4.5,
      beds: 1,
      baths: 1,
      guests: 2,
      amenities: ['Desert View', 'Campfire', 'Stargazing']
    },
    {
      id: '5',
      title: 'Lakeside Cottage',
      location: 'Lake District',
      price: 150,
      rating: 4.9,
      beds: 2,
      baths: 1,
      guests: 4,
      amenities: ['Lake Access', 'Fishing', 'Kayak']
    },
    {
      id: '6',
      title: 'Treehouse Escape',
      location: 'Costa Rica',
      price: 200,
      rating: 4.8,
      beds: 1,
      baths: 1,
      guests: 2,
      amenities: ['Jungle View', 'Wildlife', 'Eco-friendly']
    }
  ];
}