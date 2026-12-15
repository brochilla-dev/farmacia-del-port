import { NextResponse } from "next/server";

interface GoogleReview {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
}

interface GooglePlaceResult {
  id?: string;
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReview[];
}

const FALLBACK_RESPONSE = {
  live: false,
  rating: 3.9,
  totalReviews: 21,
  reviews: [],
};

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    return NextResponse.json(FALLBACK_RESPONSE, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  }

  try {
    let placeData: GooglePlaceResult | null = null;
    const placeId = process.env.GOOGLE_PLACE_ID?.trim();

    if (placeId) {
      const res = await fetch(
        `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
        {
          headers: {
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask": "id,rating,userRatingCount,reviews",
          },
          next: { revalidate: 3600 },
        }
      );
      if (res.ok) {
        placeData = (await res.json()) as GooglePlaceResult;
      }
    } else {
      const res = await fetch(
        "https://places.googleapis.com/v1/places:searchText",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": apiKey,
            "X-Goog-FieldMask":
              "places.id,places.rating,places.userRatingCount,places.reviews",
          },
          body: JSON.stringify({
            textQuery:
              "Farmacia del port C/ del Marqués de Campo, 66, 03700 Dénia, Alicante",
            languageCode: "es",
          }),
          next: { revalidate: 3600 },
        }
      );
      if (res.ok) {
        const searchJson = (await res.json()) as {
          places?: GooglePlaceResult[];
        };
        placeData = searchJson.places?.[0] ?? null;
      }
    }

    if (!placeData || typeof placeData.rating !== "number") {
      return NextResponse.json(FALLBACK_RESPONSE, {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
        },
      });
    }

    const bestReviews = (placeData.reviews ?? [])
      .filter((r) => (r.rating ?? 0) >= 4 && Boolean(r.text?.text))
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      .slice(0, 3)
      .map((r, index) => ({
        id: `google-live-${index}`,
        author: r.authorAttribution?.displayName ?? "Cliente de Google",
        rating: r.rating ?? 5,
        comment: r.text?.text ?? "",
        date: r.relativePublishTimeDescription ?? "Google Maps",
      }));

    return NextResponse.json(
      {
        live: true,
        rating: placeData.rating,
        totalReviews: placeData.userRatingCount ?? 21,
        reviews: bestReviews,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching Google Places reviews:", error);
    return NextResponse.json(FALLBACK_RESPONSE, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600",
      },
    });
  }
}
