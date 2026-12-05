import { generateJSON } from "@/lib/gemini";
import { JUDGES } from "@/lib/judges";
import { getMarket } from "@/lib/markets";

export const maxDuration = 60;

// POST /api/judge/panel
// Generates an individual multi-turn discussion between Ada, Tunde, and Sarah,
// detailed multi-sentence reviews & advice from each advisor, and a final conclusion.
export async function POST(request) {
  try {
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

    if (!idea || typeof idea !== "string" || idea.trim().length < 10) {
      return Response.json(
        { error: "Idea must be at least 10 characters long." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is not configured in .env.local" },
        { status: 500 }
      );
    }

    const systemInstruction = `
You are simulating an advisory board meeting with three distinct business advisors reviewing a business idea in ${market.name} (${market.currency}):
1. ${JUDGES.ada.name} (${JUDGES.ada.role}): ${JUDGES.ada.description}
2. ${JUDGES.tunde.name} (${JUDGES.tunde.role}): ${JUDGES.tunde.description}
3. ${JUDGES.sarah.name} (${JUDGES.sarah.role}): ${JUDGES.sarah.description}

Local Context: ${market.context}.
Write in plain, clear, everyday English. Give thorough, practical, actionable advice — never shallow 1-2 line blurbs.
`;

    const prompt = `
Review and discuss this business idea for ${market.name} (${market.currency}):

Business Idea:
"${idea.trim()}"

Generate:
1. "discussion": A realistic 7-message conversation where Ada, Tunde, and Sarah discuss this business together as individuals BEFORE reaching a conclusion. They must address each other by name, react to each other's points, debate trade-offs, and build toward agreement.
2. "individualReviews": Detailed, thorough written reviews and advice from EACH of the 3 advisors (Ada, Tunde, Sarah). Each "detailedReview" MUST be 4 to 5 full, thoughtful sentences explaining strengths, concerns, and what to do next — NOT a short 2-line summary. Each must also include 3 specific "keyAdvice" action steps.
3. "conclusion": The final board conclusion reached after their discussion.

Return ONLY valid JSON with this exact shape:
{
  "discussion": [
    {
      "speakerId": "ada",
      "speakerName": "Ada",
      "speakerRole": "Operations & Tech Advisor",
      "message": "2-3 sentences from Ada opening the discussion on operations and delivery."
    },
    {
      "speakerId": "tunde",
      "speakerName": "Tunde",
      "speakerRole": "Business & Money Advisor",
      "message": "2-3 sentences from Tunde responding directly to Ada and examining pricing and profit."
    },
    {
      "speakerId": "sarah",
      "speakerName": "Sarah",
      "speakerRole": "Customer & Growth Advisor",
      "message": "2-3 sentences from Sarah reacting to both Ada and Tunde from the everyday customer's viewpoint."
    },
    {
      "speakerId": "ada",
      "speakerName": "Ada",
      "speakerRole": "Operations & Tech Advisor",
      "message": "Ada responds to Sarah and suggests a practical operational adjustment."
    },
    {
      "speakerId": "tunde",
      "speakerName": "Tunde",
      "speakerRole": "Business & Money Advisor",
      "message": "Tunde weighs in on how that adjustment affects cost and reaching the first 100 customers."
    },
    {
      "speakerId": "sarah",
      "speakerName": "Sarah",
      "speakerRole": "Customer & Growth Advisor",
      "message": "Sarah highlights how to build customer trust and repeat usage."
    },
    {
      "speakerId": "ada",
      "speakerName": "Ada",
      "speakerRole": "Operations & Tech Advisor",
      "message": "Ada summarizes the panel's shared alignment heading into the final conclusion."
    }
  ],
  "individualReviews": [
    {
      "id": "ada",
      "name": "Ada",
      "role": "Operations & Tech Advisor",
      "score": 78,
      "verdict": "Promising",
      "detailedReview": "4 to 5 full sentences with Ada's thorough review of how the business runs, reliability, bottlenecks, and practical execution.",
      "keyAdvice": [
        "Concrete step 1 from Ada",
        "Concrete step 2 from Ada",
        "Concrete step 3 from Ada"
      ]
    },
    {
      "id": "tunde",
      "name": "Tunde",
      "role": "Business & Money Advisor",
      "score": 74,
      "verdict": "Promising",
      "detailedReview": "4 to 5 full sentences with Tunde's thorough review of pricing, cashflow, getting paying customers, and margins.",
      "keyAdvice": [
        "Concrete step 1 from Tunde",
        "Concrete step 2 from Tunde",
        "Concrete step 3 from Tunde"
      ]
    },
    {
      "id": "sarah",
      "name": "Sarah",
      "role": "Customer & Growth Advisor",
      "score": 82,
      "verdict": "Strong",
      "detailedReview": "4 to 5 full sentences with Sarah's thorough review of customer experience, simplicity, trust, and word-of-mouth growth.",
      "keyAdvice": [
        "Concrete step 1 from Sarah",
        "Concrete step 2 from Sarah",
        "Concrete step 3 from Sarah"
      ]
    }
  ],
  "conclusion": {
    "overallScore": 78,
    "headline": "Short clear headline summarizing the board's verdict",
    "summary": "3 to 4 sentences synthesizing what Ada, Tunde, and Sarah concluded together and why this business can succeed.",
    "topPriorities": [
      "Top priority #1 to execute this month",
      "Top priority #2 to execute this month",
      "Top priority #3 to execute this month"
    ]
  }
}
`;

    const result = await generateJSON(prompt, systemInstruction);

    const clampScore = (val) => {
      const n = Number(val);
      if (Number.isNaN(n)) return 75;
      return Math.min(100, Math.max(0, Math.round(n)));
    };

    const discussion = Array.isArray(result?.discussion) ? result.discussion : [];
    const individualReviews = Array.isArray(result?.individualReviews)
      ? result.individualReviews.map((r) => ({
          ...r,
          score: clampScore(r.score),
          keyAdvice: Array.isArray(r.keyAdvice) ? r.keyAdvice : [],
        }))
      : [];

    const conclusion = {
      overallScore: clampScore(result?.conclusion?.overallScore),
      headline: result?.conclusion?.headline || "Strong foundation with clear growth priorities",
      summary:
        result?.conclusion?.summary ||
        "The advisors agree this idea addresses a real customer need. Focus on reliable delivery, clear pricing, and simple onboarding to expand steadily.",
      topPriorities: Array.isArray(result?.conclusion?.topPriorities)
        ? result.conclusion.topPriorities
        : [],
    };

    return Response.json(
      {
        discussion,
        individualReviews,
        conclusion,
      },
      { status: 200 }
    );
  } catch (error) {
    return Response.json(
      { error: error.message || "Failed to generate advisor panel review" },
      { status: 500 }
    );
  }
}
