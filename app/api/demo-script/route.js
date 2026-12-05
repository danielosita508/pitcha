import { generateJSON } from "@/lib/gemini";
import { getMarket } from "@/lib/markets";

export const maxDuration = 60;

export async function POST(request) {
  try {
    // 1. Parse request body safely
    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { error: "Invalid JSON in request body." },
        { status: 400 }
      );
    }

    const { idea, market: marketId } = body || {};
    const market = getMarket(marketId);

    // 2. Validate idea: reject if missing or under 10 characters
    if (!idea || typeof idea !== "string" || idea.trim().length < 10) {
      return Response.json(
        { error: "Idea must be at least 10 characters long." },
        { status: 400 }
      );
    }

    // 3. Verify GEMINI_API_KEY is configured
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is not configured in .env.local" },
        { status: 500 }
      );
    }

    // Persona: Practical Business Communication Coach
    const coachSystemInstruction = `
You are a practical business communication coach specialized in ${market.name} (${market.currency}).
You help business owners explain and expand their ideas clearly when meeting partners, customers, banks, or investors.
Local Context: ${market.context}.
Keep every sentence in simple, everyday English — clear, confident, and free of confusing jargon.
`;

    // 4. Construct prompt for 3-minute walkthrough script
    const prompt = `
Create a clear, step-by-step 3-minute business walkthrough script for this business idea in ${market.name} (${market.currency}):

Business Idea:
"${idea.trim()}"

Target: A practical 3-minute (180 seconds) walkthrough for potential partners, customers, or investors. Use realistic local stories, customer examples, and currency for ${market.name}.

Return ONLY a JSON object with this exact shape:
{
  "totalDuration": "180 seconds (3:00 mins)",
  "openingHook": "A clear 1-sentence opening line that captures attention immediately",
  "steps": [
    {
      "time": "00:00 - 00:25",
      "cue": "OPENING & HOOK",
      "action": "Introduce yourself and share a relatable customer story.",
      "speech": "Earlier today, a shop owner in Balogun Market sold ₦200,000 worth of goods...",
      "directorNote": "Speak calmly and clearly so the customer story lands."
    },
    {
      "time": "00:25 - 00:55",
      "cue": "THE CUSTOMER PROBLEM",
      "action": "Show a simple comparison of the old manual way vs the problem it causes.",
      "speech": "When she tried to restock on credit, lenders turned her away because she had no clean sales records...",
      "directorNote": "Highlight the everyday frustration your customer faces."
    },
    {
      "time": "00:55 - 01:40",
      "cue": "HOW YOUR SOLUTION WORKS",
      "action": "Walk through a quick live example or visual of your product.",
      "speech": "Watch how simple this is. She sends a 5-second voice note, and our tool records the sale automatically...",
      "directorNote": "Show how effortless it is for a busy customer."
    },
    {
      "time": "01:40 - 02:20",
      "cue": "HOW YOU MAKE MONEY",
      "action": "Show your pricing, profit margin, and early customer numbers.",
      "speech": "We charge a small, transparent fee on each transaction. With 500 active shops...",
      "directorNote": "Keep the numbers simple and easy to follow."
    },
    {
      "time": "02:20 - 02:45",
      "cue": "GROWTH & EXPANSION PLAN",
      "action": "Explain how you will reach more customers and why they stay with you.",
      "speech": "Unlike generic software, our product works reliably on low data and builds local trust...",
      "directorNote": "Show your clear path to growing across new neighborhoods or cities."
    },
    {
      "time": "02:45 - 03:00",
      "cue": "NEXT STEP",
      "action": "Share your contact details and clear next step for the listener.",
      "speech": "We are looking for distribution partners to help reach the next 10,000 shop owners. Thank you!",
      "directorNote": "End warmly and invite questions."
    }
  ]
}

CRITICAL RULES:
- Include 5 to 6 distinct timestamped steps covering the full 180 seconds.
- Every step MUST have "time", "cue", "action", "speech", and "directorNote".
- Use plain, everyday English grounded in ${market.name} business realities.
`;

    // 5. Call Gemini
    const result = await generateJSON(prompt, coachSystemInstruction);

    return Response.json(result, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Failed to generate walkthrough script" },
      { status: 500 }
    );
  }
}
