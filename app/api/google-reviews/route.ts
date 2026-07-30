import { NextResponse } from 'next/server';

// Cache response selama 1 jam (3600 detik)
export const revalidate = 3600;

export async function GET() {
  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;

    if (!apiKey || !placeId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Google Places API has not been configured',
          data: null 
        },
        { status: 500 }
      );
    }

    // Menggunakan Google Places API (New) - Place Details
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews,url&key=${apiKey}&language=id`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache 1 jam
    });

    if (!response.ok) {
      throw new Error(`Google API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== 'OK') {
      throw new Error(`Google API status: ${data.status} - ${data.error_message || ''}`);
    }

    const result = data.result;

    return NextResponse.json({
      success: true,
      data: {
        rating: result.rating || 0,
        totalReviews: result.user_ratings_total || 0,
        reviewsUrl: result.url || `https://search.google.com/local/writereview?placeid=${placeId}`,
        recentReviews: result.reviews?.slice(0, 3).map((review: { author_name: string; rating: number; text: string; relative_time_description: string; time: number }) => ({
          author: review.author_name,
          rating: review.rating,
          text: review.text,
          timeDescription: review.relative_time_description,
          timestamp: review.time,
        })) || [],
      },
    });
  } catch (error) {
    console.error('Error fetching Google Reviews:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to retrieve Google Reviews data',
        data: null 
      },
      { status: 500 }
    );
  }
}
