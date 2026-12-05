import {
  createGoogleSlidesDeck,
  isGoogleSlidesConfigured,
} from "@/lib/googleSlides";

export const maxDuration = 60;

// GET /api/slides/google -> lets UI know if server-side Google Slides Service Account is configured
export async function GET() {
  return Response.json(
    { configured: isGoogleSlidesConfigured() },
    { status: 200 }
  );
}

// POST /api/slides/google -> creates a real Google Slides presentation via the Google Slides API
export async function POST(request) {
  try {
    if (!isGoogleSlidesConfigured()) {
      return Response.json(
        {
          configured: false,
          error:
            "Live Google Slides API requires GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY on the server. Use Download Google Slides (.pptx) for instant editable Google Slides import without any setup.",
        },
        { status: 503 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { error: "Invalid JSON in request body." },
        { status: 400 }
      );
    }

    const { idea, xrayData } = body || {};
    if (!xrayData) {
      return Response.json(
        { error: "xrayData is required to create Google Slides." },
        { status: 400 }
      );
    }

    const result = await createGoogleSlidesDeck({ idea, xrayData });
    return Response.json(result, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Failed to create Google Slides presentation." },
      { status: 500 }
    );
  }
}
