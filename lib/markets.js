/**
 * Pitcha Market Configurations
 * Calibrates currency, local context, and rotating business expansion examples per region.
 */

export const MARKETS = {
  nigeria: {
    id: "nigeria",
    code: "NG",
    name: "Nigeria",
    flag: "NG",
    currency: "Naira (₦)",
    context: "Naira volatility, USSD/SMS fallback, Lagos/Kano trade corridors, payment trust, informal cash economy",
    judgeLens: "Evaluates real Nigerian market realities: operating costs, customer purchasing power, network reliability, and local trust.",
    examples: [
      "WhatsApp bookkeeping and credit-tracking tool for market shop owners in Lagos",
      "Solar-powered cold storage pay-as-you-go for tomato farmers in Kano",
      "Micro-insurance and maintenance plans for commercial riders in Ibadan",
      "Direct farm-to-restaurant bulk produce supply network across Abuja",
      "Subscription laundry pickup and doorstep delivery for busy professionals in Lekki",
      "Shared commercial kitchen and packaging hub for growing food brands in Ikeja",
      "Installment payment plan for tailors and fashion workshops buying sewing machines",
      "Same-day spare parts sourcing and delivery for auto mechanics in Ladipo",
      "Offline-first inventory and expiry alert app for neighborhood pharmacies in Enugu",
      "Weekend vocational upskilling and job placement hub for young tradespeople in Port Harcourt",
      "Automated invoice and receipt tracker for freelance artisans and contractors",
      "Bulk wholesale buying club helping corner kiosks lower restocking costs by 15%",
    ],
  },
  kenya: {
    id: "kenya",
    code: "KE",
    name: "Kenya",
    flag: "KE",
    currency: "Kenyan Shillings (KES)",
    context: "M-Pesa dominance, Safaricom Daraja APIs, SACCO credit unions, agri-produce supply chains, Nairobi Silicon Savannah",
    judgeLens: "Evaluates integration with M-Pesa rails, SACCO farmer networks, county regulatory frameworks, and East African cross-border trade.",
    examples: [
      "M-Pesa automated cashflow lending for tea and coffee SACCOs in Eldoret",
      "Smart solar water pumps on pay-as-you-harvest plans for smallholders in Kisumu",
      "WhatsApp delivery coordination for courier fleets across Nairobi",
      "Neighborhood milk chilling and quality-testing stations for dairy farmers in Kiambu",
      "B2B packaging and branding marketplace for Kenyan skincare and food makers",
      "Digital booking and route-planning platform for regional shuttle operators",
      "Mobile vet advisory and feed subscription for poultry farmers in Nakuru",
      "Affordable co-warehousing and cold-chain lockers for fresh produce exporters",
      "Loyalty and repeat-order app for local salons and barbershops using M-Pesa",
      "Bulk building-materials procurement platform for independent contractors in Mombasa",
      "Online vocational training and certification for solar technicians in East Africa",
      "Fresh meal-prep subscription sourced directly from peri-urban farms around Nairobi",
    ],
  },
  india: {
    id: "india",
    code: "IN",
    name: "India",
    flag: "IN",
    currency: "Indian Rupee (₹)",
    context: "UPI volume, ONDC, Bharat vernacular internet, razor-thin unit economics, tier-2/tier-3 distribution",
    judgeLens: "Evaluates zero-MDR UPI economics, customer acquisition at scale, vernacular voice-first UX, and competing effectively in local markets.",
    examples: [
      "Voice-first UPI billing and stock reorder app for Kirana stores in Jaipur",
      "Crop disease photo check and mandi price alerts for farmers in Punjab",
      "Micro-savings and daily pension plans for delivery workers in Pune",
      "Regional D2C spice and millet brand connecting women self-help groups to urban buyers",
      "Same-day tailoring and alteration pickup service for residential societies in Bengaluru",
      "Shared EV battery-swapping and fleet maintenance hubs for three-wheeler drivers",
      "Vernacular exam prep and job-readiness coaching for tier-3 college students",
      "Zero-waste tiffin subscription for office parks and student hostels in Indore",
      "Digital catalog and GST invoicing tool for local textile wholesalers in Surat",
      "Home elder-care coordination and verified nurse booking in tier-2 cities",
      "Cloud kitchen brand licensing regional street-food recipes across malls",
      "Hyperlocal repair and appliance warranty membership for middle-income households",
    ],
  },
  global: {
    id: "global",
    code: "GL",
    name: "Global",
    flag: "GL",
    currency: "US Dollars ($)",
    context: "Global SaaS and modern service benchmarks, clear recurring revenue, retention, and scalable distribution",
    judgeLens: "Evaluates differentiation, customer retention, sustainable margins, sales cycles, and international growth potential.",
    examples: [
      "Automated compliance and vendor audit assistant for growing fintech teams",
      "On-call incident triage assistant that turns monitoring alerts into guided fixes",
      "Design-to-code component sync tool keeping product teams aligned",
      "Boutique B2B sustainability reporting platform for mid-sized manufacturers",
      "AI-assisted onboarding and client portal for independent accounting firms",
      "Subscription maintenance and preventive inspection service for commercial property owners",
      "Cross-border payroll and contractor compliance workspace for remote teams",
      "Localized customer support translation hub for fast-growing e-commerce brands",
      "Automated inventory forecasting for multi-location specialty retail stores",
      "B2B wholesale ordering portal replacing email and PDF sheets for food distributors",
      "Interactive training simulator for healthcare and hospitality staff onboarding",
      "Fractional CFO cashflow dashboard built for service agencies and studios",
    ],
  },
};

export function getMarket(marketId) {
  return MARKETS[marketId] || MARKETS.nigeria;
}

export function getRotatingExamples(marketId, rotationStep = 0, count = 3) {
  const market = getMarket(marketId);
  const pool = market.examples || [];
  if (pool.length <= count) return pool;

  const start = ((rotationStep * count) % pool.length + pool.length) % pool.length;
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(pool[(start + i) % pool.length]);
  }
  return result;
}
