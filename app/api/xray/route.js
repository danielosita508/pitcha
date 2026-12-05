import { generateJSON } from "@/lib/gemini";
import { getMarket } from "@/lib/markets";

export const maxDuration = 60;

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
You are a helpful, practical business growth advisor helping owners define, structure, and expand business ideas in ${market.name} (${market.currency}).
Local Context: ${market.context}.
Lens: ${market.judgeLens}
Write in clear, simple, everyday English. Be thorough, realistic, and constructive.
`;

    const prompt = `
Break down, define, and expand the following business idea for the ${market.name} market (${market.currency}) in clear, practical detail:

Business Idea:
"${idea.trim()}"

Return ONLY a JSON object with this exact shape:
{
  "problemScore": 7, // number from 0 to 10 scoring how real and urgent this customer need is
  "businessDefinition": "A clear 3-4 sentence explanation defining what the business actually does, who the primary customers are, what core value they receive, and how revenue flows.",
  "scalability": "A detailed 3-4 sentence growth roadmap explaining how this business can scale over time (expanding to new neighborhoods/cities, reaching more customers, partnerships, or adding higher-value services).",
  "hindrances": "A detailed 3-4 sentence breakdown of what may hinder or slow down the business in ${market.name} (infrastructure, customer trust, cashflow, competition, or regulations).",
  "problemsAndSolutions": [
    { "problem": "Specific operational or customer adoption challenge", "solution": "Practical step-by-step way to solve it in ${market.name}" },
    { "problem": "Specific pricing, trust, or cashflow challenge", "solution": "Practical step-by-step way to solve it in ${market.name}" },
    { "problem": "Specific supply, delivery, or scaling challenge", "solution": "Practical step-by-step way to solve it in ${market.name}" }
  ],
  "marketSize": "Realistic local market opportunity in ${market.currency} and USD for ${market.name}, written simply",
  "competitors": [
    { "name": "Competitor 1", "gap": "What they miss or how your business can serve customers better in ${market.name}" },
    { "name": "Competitor 2", "gap": "What they miss or how your business can serve customers better in ${market.name}" }
  ],
  "weakness": "The single biggest risk to watch out for in ${market.name}, written in plain language",
  "suggestion": "One clear, practical way to expand and strengthen this business idea in ${market.name}",
  "pitchScript": "A clear, natural 60-second spoken summary of the business with a relatable ${market.name} opening",
  "slideOutline": [
    { "title": "Problem", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Solution", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Market", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Product", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "How It Works", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Revenue Model", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Competition", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Team", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Growth Plan", "bullets": ["Bullet 1", "Bullet 2"] },
    { "title": "Next Steps", "bullets": ["Bullet 1", "Bullet 2"] }
  ],
  "financialModel": {
    "recommendedModel": "Subscription | One-Time | Usage-Based",
    "tiers": [
      {
        "name": "Starter",
        "priceUsd": 5,
        "priceNgn": 7500,
        "billingCycle": "month",
        "features": ["Feature 1", "Feature 2"]
      },
      {
        "name": "Growth",
        "priceUsd": 25,
        "priceNgn": 37500,
        "billingCycle": "month",
        "features": ["Everything in Starter", "More Capacity", "Priority Support"]
      }
    ],
    "unitEconomics": {
      "estimatedCacUsd": 15,
      "estimatedLtvUsd": 95,
      "grossMarginPct": 75,
      "breakEvenUsers": 350
    },
    "month12ProjectionUsd": 45000
  }
}

CRITICAL RULES:
- "problemsAndSolutions" MUST include 3 to 4 realistic problem-and-solution pairs tailored to ${market.name}.
- "slideOutline" MUST contain EXACTLY 10 slides with 2 to 3 concise, plain-English bullet points each.
- "problemScore" must be a number from 0 to 10.
- "financialModel" must provide realistic costs, margins, and pricing calibrated for ${market.name} (${market.currency}).
`;

    const analysis = await generateJSON(prompt, systemInstruction);

    // Safe fallbacks for newly added breakdown fields
    if (!analysis.businessDefinition) {
      analysis.businessDefinition = analysis.marketSize || "Clear customer-focused solution solving an everyday market problem.";
    }
    if (!analysis.scalability) {
      analysis.scalability = analysis.suggestion || "Start in one local hub, refine repeat usage, and expand through local partnerships.";
    }
    if (!analysis.hindrances) {
      analysis.hindrances = analysis.weakness || "Customer trust, distribution costs, and payment friction may slow early rollout.";
    }
    if (!Array.isArray(analysis.problemsAndSolutions) || analysis.problemsAndSolutions.length === 0) {
      analysis.problemsAndSolutions = [
        {
          problem: analysis.weakness || "Early customer trust and onboarding friction",
          solution: analysis.suggestion || "Start with assisted onboarding in one dense market cluster before scaling.",
        },
      ];
    }

    if (!analysis.financialModel || typeof analysis.financialModel !== "object") {
      analysis.financialModel = {
        recommendedModel: "Subscription",
        tiers: [
          {
            name: "Starter",
            priceUsd: 5,
            priceNgn: 7500,
            billingCycle: "month",
            features: ["Core Access", "Basic Reports", "Email Support"],
          },
          {
            name: "Growth",
            priceUsd: 25,
            priceNgn: 37500,
            billingCycle: "month",
            features: ["Unlimited Usage", "Priority Processing", "API Access"],
          },
        ],
        unitEconomics: {
          estimatedCacUsd: 15,
          estimatedLtvUsd: 95,
          grossMarginPct: 75,
          breakEvenUsers: 350,
        },
        month12ProjectionUsd: 45000,
      };
    } else {
      if (!Array.isArray(analysis.financialModel.tiers) || analysis.financialModel.tiers.length === 0) {
        analysis.financialModel.tiers = [
          {
            name: "Starter",
            priceUsd: 5,
            priceNgn: 7500,
            billingCycle: "month",
            features: ["Core Features", "Standard Support"],
          },
          {
            name: "Growth",
            priceUsd: 25,
            priceNgn: 37500,
            billingCycle: "month",
            features: ["Advanced Features", "Priority Support"],
          },
        ];
      }
      if (!analysis.financialModel.unitEconomics || typeof analysis.financialModel.unitEconomics !== "object") {
        analysis.financialModel.unitEconomics = {
          estimatedCacUsd: 15,
          estimatedLtvUsd: 95,
          grossMarginPct: 75,
          breakEvenUsers: 350,
        };
      }
    }

    return Response.json(analysis, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: error.message || "Failed to analyze idea" },
      { status: 500 }
    );
  }
}
