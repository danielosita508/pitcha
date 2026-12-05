"use client";

import { useState } from "react";
import { IconCheck, IconTrendingUp } from "./Icons";

/**
 * FinancialSimulator: Clean Editorial Money & Profit Planner
 */
export default function FinancialSimulator({ financialModel, currencySymbol = "₦" }) {
  const [customerCount, setCustomerCount] = useState(250);
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);

  const model = financialModel || {
    recommendedModel: "Subscription",
    tiers: [
      {
        name: "Starter",
        priceUsd: 5,
        priceNgn: 7500,
        billingCycle: "month",
        features: ["Core Platform Access", "Self-Serve Onboarding", "Email Support"],
      },
      {
        name: "Growth",
        priceUsd: 25,
        priceNgn: 37500,
        billingCycle: "month",
        features: ["Unlimited Analyses", "Priority Processing", "Full Slide Exports", "API Access"],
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

  const ltvCacRatio = cac > 0 ? (ltv / cac).toFixed(1) : "0.0";

  const activeTier = tiers[selectedTierIndex] || tiers[0] || { priceUsd: 5, priceNgn: 7500 };
  const tierPriceUsd = Number(activeTier.priceUsd) || 5;
  const tierPriceNgn = Number(activeTier.priceNgn) || tierPriceUsd * 1500;

  const monthlyRevenueUsd = customerCount * tierPriceUsd;
  const monthlyRevenueNgn = customerCount * tierPriceNgn;

  const grossProfitUsd = monthlyRevenueUsd * (marginPct / 100);
  const grossProfitNgn = monthlyRevenueNgn * (marginPct / 100);

  const totalCacExpense = customerCount * cac;
  const monthsToBreakEven = grossProfitUsd > 0
    ? Math.max(1, Math.ceil(totalCacExpense / grossProfitUsd))
    : 12;

  return (
    <section className="w-full editorial-card p-6 sm:p-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="section-eyebrow flex items-center gap-1.5 text-emerald-700 mb-1">
            <IconTrendingUp className="w-3.5 h-3.5" />
            <span>Money &amp; Profit Planner</span>
          </span>
          <h2 className="font-outfit text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pricing &amp; Profit Estimator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            See your customer costs, profit margins, and how monthly income grows as you add more customers.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-slate-500 font-medium">Revenue Model:</span>
          <span className="px-3 py-1 rounded-md text-xs font-semibold font-mono bg-slate-100 text-slate-800 border border-slate-200 uppercase">
            {recommendedModel}
          </span>
        </div>
      </div>

      {/* 5 Key Business Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="editorial-subpanel p-4 flex flex-col justify-between">
          <span className="text-xs text-slate-500 font-medium">Cost Per Customer</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold font-mono text-slate-900">${cac}</span>
            <span className="text-[11px] text-slate-500 font-mono">/cust</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1">Marketing &amp; sales cost</span>
        </div>

        <div className="editorial-subpanel p-4 flex flex-col justify-between">
          <span className="text-xs text-slate-500 font-medium">Value Per Customer</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold font-mono text-emerald-700">${ltv}</span>
            <span className="text-[11px] text-slate-500 font-mono">/cust</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1">Earned over time</span>
        </div>

        <div className="bg-white border border-slate-300 rounded-xl p-4 flex flex-col justify-between">
          <span className="text-xs text-slate-700 font-semibold">Return vs Cost</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold font-mono text-slate-900">{ltvCacRatio}x</span>
          </div>
          <span className={`text-[11px] font-semibold mt-1 ${Number(ltvCacRatio) >= 3 ? "text-emerald-700" : "text-amber-700"}`}>
            {Number(ltvCacRatio) >= 3 ? "Healthy (3x+)" : "Aim for 3x or higher"}
          </span>
        </div>

        <div className="editorial-subpanel p-4 flex flex-col justify-between">
          <span className="text-xs text-slate-500 font-medium">Profit Margin</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold font-mono text-slate-900">{marginPct}%</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1">Kept after direct costs</span>
        </div>

        <div className="editorial-subpanel p-4 flex flex-col justify-between col-span-2 sm:col-span-1">
          <span className="text-xs text-slate-500 font-medium">Break-Even Goal</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-extrabold font-mono text-slate-900">{breakEvenUsers.toLocaleString()}</span>
            <span className="text-[11px] text-slate-500">cust</span>
          </div>
          <span className="text-[11px] text-slate-500 mt-1">Needed to cover costs</span>
        </div>
      </div>

      {/* Interactive Customer Volume Slider */}
      <div className="editorial-subpanel p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 mb-5">
          <div>
            <span className="section-eyebrow block">Growth Estimator</span>
            <h3 className="font-outfit text-lg font-bold text-slate-900 mt-0.5">
              Monthly Paying Customers:{" "}
              <span className="text-emerald-700 font-mono font-extrabold">{customerCount.toLocaleString()}</span>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="plan-select" className="text-xs text-slate-600 font-medium">
              Selected Plan:
            </label>
            <select
              id="plan-select"
              value={selectedTierIndex}
              onChange={(e) => setSelectedTierIndex(Number(e.target.value))}
              className="bg-white border border-slate-300 text-slate-800 text-xs font-semibold rounded-lg px-3 py-1.5 min-h-[36px] focus:outline-none focus:border-slate-500"
            >
              {tiers.map((t, idx) => (
                <option key={idx} value={idx}>
                  {t.name} (${t.priceUsd}/mo)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2.5">
          <input
            aria-label="Monthly paying customers"
            type="range"
            min="10"
            max="5000"
            step="10"
            value={customerCount}
            onChange={(e) => setCustomerCount(Number(e.target.value))}
            className="w-full editorial-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500">
            <span>10 (Starting Out)</span>
            <span>1,000 (Growing)</span>
            <span>5,000 (Expanded)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-slate-200">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <span className="text-xs text-slate-500 font-medium">Monthly Income</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-extrabold font-mono text-emerald-700">
                ${monthlyRevenueUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {currencySymbol}{monthlyRevenueNgn.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <span className="text-xs text-slate-500 font-medium">Estimated Profit ({marginPct}%)</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-extrabold font-mono text-slate-900">
                ${grossProfitUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </span>
              <span className="text-xs font-mono text-slate-500">
                {currencySymbol}{grossProfitNgn.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo
              </span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <span className="text-xs text-slate-500 font-medium">Time to Recover Customer Cost</span>
            <div className="mt-1 flex flex-col">
              <span className="text-xl font-extrabold font-mono text-amber-700">
                ~{monthsToBreakEven} {monthsToBreakEven === 1 ? "month" : "months"}
              </span>
              <span className="text-xs text-slate-500">
                On ${totalCacExpense.toLocaleString()} marketing spend
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Pricing Plans */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-outfit text-base font-bold text-slate-900">
            Suggested Pricing Plans
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            Year 1 Goal: ${month12ProjectionUsd.toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((tier, idx) => {
            const isFeatured = idx === 1 || tier.isFeatured;

            return (
              <div
                key={idx}
                className={`relative rounded-xl p-5 flex flex-col justify-between transition ${
                  isFeatured
                    ? "bg-white border-2 border-slate-900 shadow-sm"
                    : "bg-white border border-slate-200"
                }`}
              >
                {isFeatured && (
                  <span className="inline-block self-start mb-2 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-900 text-white">
                    Recommended Plan
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-outfit text-base font-bold text-slate-900">{tier.name}</h4>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                      {tier.billingCycle || "month"}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-mono text-slate-900">
                      ${tier.priceUsd}
                    </span>
                    <span className="text-xs text-slate-500">/mo</span>
                    {tier.priceNgn && (
                      <span className="text-xs font-mono text-slate-500 ml-2">
                        ({currencySymbol}{Number(tier.priceNgn).toLocaleString()})
                      </span>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {Array.isArray(tier.features) &&
                      tier.features.map((feature, fIdx) => (
                        <li key={fIdx} className="text-xs text-slate-700 flex items-start gap-2">
                          <IconCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
