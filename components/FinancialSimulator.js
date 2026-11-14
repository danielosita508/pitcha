"use client";

import { useState } from "react";
import { usePollar } from "@pollar/react";

/**
 * FinancialSimulator: AI Unit Economics Simulator & Live Stellar Tier Checkout
 * Clean Light Mode for white background with high-contrast metrics and live Pollar payments.
 */
export default function FinancialSimulator({ financialModel, currencySymbol = "₦" }) {
  const { wallet, isAuthenticated, openLoginModal, runTx, walletBalance } = usePollar();

  // Active customer volume slider state (10 to 5,000)
  const [customerCount, setCustomerCount] = useState(250);
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);

  // Transaction state for testing live checkouts
  const [payingTier, setPayingTier] = useState(null);
  const [txSuccessHash, setTxSuccessHash] = useState(null);
  const [txError, setTxError] = useState(null);

  // Safe fallback data if model is loading or missing
  const model = financialModel || {
    recommendedModel: "Subscription",
    tiers: [
      {
        name: "Starter",
        priceUsd: 5,
        priceNgn: 7500,
        billingCycle: "month",
        features: ["Core Platform Access", "Self-Serve Onboarding", "Community Slack"],
      },
      {
        name: "Pro Builder",
        priceUsd: 25,
        priceNgn: 37500,
        billingCycle: "month",
        features: ["Unlimited X-Rays", "Priority Judge Access", "Full Deck Exports", "API Access"],
      },
      {
        name: "Enterprise",
        priceUsd: 99,
        priceNgn: 150000,
        billingCycle: "month",
        features: ["Custom Integrations", "Dedicated Account Manager", "99.9% SLA"],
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

  const { unitEconomics = {}, tiers = [], recommendedModel = "Subscription", month12ProjectionUsd = 0 } = model;
  const cac = Number(unitEconomics.estimatedCacUsd) || 15;
  const ltv = Number(unitEconomics.estimatedLtvUsd) || 95;
  const marginPct = Number(unitEconomics.grossMarginPct) || 75;
  const breakEvenUsers = Number(unitEconomics.breakEvenUsers) || 350;

  // LTV:CAC ratio calculation
  const ltvCacRatio = cac > 0 ? (ltv / cac).toFixed(1) : "0.0";

  // Dynamic calculations based on slider and selected tier
  const activeTier = tiers[selectedTierIndex] || tiers[0] || { priceUsd: 5, priceNgn: 7500 };
  const tierPriceUsd = Number(activeTier.priceUsd) || 5;
  const tierPriceNgn = Number(activeTier.priceNgn) || tierPriceUsd * 1500;

  // Monthly Revenue
  const monthlyRevenueUsd = customerCount * tierPriceUsd;
  const monthlyRevenueNgn = customerCount * tierPriceNgn;

  // Gross Profit
  const grossProfitUsd = monthlyRevenueUsd * (marginPct / 100);
  const grossProfitNgn = monthlyRevenueNgn * (marginPct / 100);

  // Months to Break Even (payback period)
  const totalCacExpense = customerCount * cac;
  const monthsToBreakEven = grossProfitUsd > 0
    ? Math.max(1, Math.ceil(totalCacExpense / grossProfitUsd))
    : 12;

  // Execute on-chain test checkout via Pollar runTx
  const handleTestCheckout = async (tier, index) => {
    setTxError(null);
    setTxSuccessHash(null);

    if (!isAuthenticated) {
      if (typeof openLoginModal === "function") {
        openLoginModal();
      }
      return;
    }

    setPayingTier(index);

    try {
      const merchantAddress =
        process.env.NEXT_PUBLIC_POLLAR_MERCHANT_ADDRESS ||
        wallet?.address ||
        "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

      const balances = walletBalance?.data?.balances || [];
      const usdcAsset = balances.find((b) => b.code?.toUpperCase() === "USDC");
      const usdcAvailable = parseFloat(usdcAsset?.available || usdcAsset?.balance || "0");

      const USDC_ISSUER = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

      const price = Number(tier.priceUsd) || 5;
      const formattedAmount = price.toFixed(7);

      let txAsset;
      if (usdcAvailable >= price) {
        txAsset = {
          type: "credit_alphanum4",
          code: "USDC",
          issuer: USDC_ISSUER,
        };
      } else {
        // Fallback: 5 native XLM for testing
        txAsset = { type: "native" };
      }

      const outcome = await runTx("payment", {
        destination: merchantAddress,
        amount: formattedAmount,
        asset: txAsset,
      });

      if (outcome && (outcome.status === "success" || outcome.status === "pending")) {
        setTxSuccessHash(outcome.hash || "stellar-tx-confirmed");
      } else if (outcome?.status === "error") {
        setTxError(outcome.message || outcome.details || "Payment rejected or failed.");
      }
    } catch (err) {
      console.error("Test checkout error:", err);
      setTxError(err.message || "Failed to execute Stellar payment.");
    } finally {
      setPayingTier(null);
    }
  };

  return (
    <section className="w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-50/60 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            AI FINANCIAL CO-FOUNDER
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Unit Economics & Revenue Simulator
          </h2>
          <p className="text-sm text-slate-600 mt-1 max-w-xl">
            Simulate African market cash flows, stress-test your LTV:CAC ratio, and run instant on-chain test checkouts via Pollar on Stellar Testnet.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">Model:</span>
          <span className="px-3 py-1.5 rounded-xl text-xs font-bold font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 uppercase tracking-wider">
            {recommendedModel}
          </span>
        </div>
      </div>

      {/* 5 Key Unit Economics Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8 relative z-10">
        {/* Estimated CAC */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 transition">
          <span className="text-xs text-slate-500 font-medium">Estimated CAC</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-slate-900">${cac}</span>
            <span className="text-[11px] text-slate-500 font-mono">/user</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Acquisition Cost</span>
        </div>

        {/* Estimated LTV */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 transition">
          <span className="text-xs text-slate-500 font-medium">Estimated LTV</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-emerald-700">${ltv}</span>
            <span className="text-[11px] text-slate-500 font-mono">/user</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Customer Lifetime Value</span>
        </div>

        {/* LTV : CAC Ratio */}
        <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-4 flex flex-col justify-between shadow-xs">
          <span className="text-xs text-indigo-800 font-medium">LTV : CAC Ratio</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-indigo-700">{ltvCacRatio}x</span>
          </div>
          <span className={`text-[10px] font-semibold mt-1 ${Number(ltvCacRatio) >= 3 ? "text-emerald-700" : "text-amber-700"}`}>
            {Number(ltvCacRatio) >= 3 ? "✓ Investor Healthy (>3x)" : "⚠ Needs Optimization (<3x)"}
          </span>
        </div>

        {/* Gross Margin % */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 transition">
          <span className="text-xs text-slate-500 font-medium">Gross Margin</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-amber-700">{marginPct}%</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Contribution margin</span>
        </div>

        {/* Break-Even Users */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-slate-300 transition col-span-2 sm:col-span-1">
          <span className="text-xs text-slate-500 font-medium">Break-Even Users</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black font-mono text-slate-900">{breakEvenUsers.toLocaleString()}</span>
            <span className="text-[11px] text-slate-500">users</span>
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Path to profitability</span>
        </div>
      </div>

      {/* Interactive Customer Volume Slider */}
      <div className="bg-slate-50/80 border border-slate-200 rounded-2xl p-6 mb-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Interactive Scale Simulator
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Projected Customer Volume:{" "}
              <span className="text-emerald-700 font-mono font-black">{customerCount.toLocaleString()}</span> Paying Users
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-600 font-medium">Active Benchmark:</span>
            <select
              value={selectedTierIndex}
              onChange={(e) => setSelectedTierIndex(Number(e.target.value))}
              className="bg-white border border-slate-300 text-slate-800 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 shadow-xs"
            >
              {tiers.map((t, idx) => (
                <option key={idx} value={idx}>
                  {t.name} (${t.priceUsd}/mo)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Range Slider */}
        <div className="space-y-2">
          <input
            type="range"
            min="10"
            max="5000"
            step="10"
            value={customerCount}
            onChange={(e) => setCustomerCount(Number(e.target.value))}
            className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500">
            <span>10 users (Seed / Beta)</span>
            <span>1,000 users (PMF Stage)</span>
            <span>5,000 users (Growth Stage)</span>
          </div>
        </div>

        {/* Dynamic Projections calculated from slider */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <span className="text-xs text-slate-500">Monthly Projected Revenue</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-black font-mono text-emerald-700">
                ${monthlyRevenueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {currencySymbol}{monthlyRevenueNgn.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <span className="text-xs text-slate-500">Projected Gross Profit ({marginPct}%)</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-black font-mono text-indigo-700">
                ${grossProfitUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {currencySymbol}{grossProfitNgn.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <span className="text-xs text-slate-500">Months to CAC Break Even</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-black font-mono text-amber-700">
                ~{monthsToBreakEven} {monthsToBreakEven === 1 ? "month" : "months"}
              </span>
              <span className="text-xs text-slate-500">
                Payback on ${totalCacExpense.toLocaleString()} CAC
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Success / Error Feedback */}
      {txSuccessHash && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs text-emerald-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping" />
            <span>
              <strong>Stellar Testnet Transaction Successful!</strong> Hash:{" "}
              <span className="font-mono">{txSuccessHash.slice(0, 16)}...</span>
            </span>
          </div>
          <a
            href={`https://stellar.expert/explorer/testnet/tx/${txSuccessHash}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold text-cyan-700 hover:text-cyan-900 underline flex items-center gap-1"
          >
            <span>View on Stellar Expert Explorer</span>
            <span>↗</span>
          </a>
        </div>
      )}

      {txError && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-center gap-2">
          <span>⚠️ {txError}</span>
        </div>
      )}

      {/* AI-Recommended Pricing Tiers & Test Live Pollar Checkout */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>AI-Recommended Pricing Tiers</span>
            <span className="text-xs font-mono font-normal text-slate-500">
              (Live On-Chain Checkout Enabled)
            </span>
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            Month 12 Target: ${month12ProjectionUsd.toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((tier, idx) => {
            const isFeatured = idx === 1 || tier.isFeatured;
            const isPaying = payingTier === idx;

            return (
              <div
                key={idx}
                className={`relative rounded-2xl p-5 flex flex-col justify-between transition ${
                  isFeatured
                    ? "bg-white border-2 border-emerald-500 shadow-md"
                    : "bg-white border border-slate-200 hover:border-slate-300 shadow-xs"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white shadow-xs">
                    Recommended Tier
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-slate-900">{tier.name}</h4>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                      {tier.billingCycle || "month"}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-black font-mono text-slate-900">
                      ${tier.priceUsd}
                    </span>
                    <span className="text-xs text-slate-500">/mo</span>
                    {tier.priceNgn && (
                      <span className="text-xs font-mono text-slate-500 ml-2">
                        ({currencySymbol}{Number(tier.priceNgn).toLocaleString()})
                      </span>
                    )}
                  </div>

                  {/* Feature list */}
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {Array.isArray(tier.features) &&
                      tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="text-xs text-slate-700 flex items-start gap-2">
                          <svg
                            className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Test Live Pollar Checkout Button */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={isPaying}
                    onClick={() => handleTestCheckout(tier, idx)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                      isFeatured
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black shadow-xs active:scale-98"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 active:scale-98"
                    } ${isPaying ? "opacity-60 cursor-not-allowed" : ""}`}
                  >
                    {isPaying ? (
                      <>
                        <svg className="w-3.5 h-3.5 animate-spin text-current" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>Executing Stellar Payment...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Test Live Pollar Checkout (${tier.priceUsd})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
