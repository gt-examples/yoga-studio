"use client";

import { useState } from "react";
import { T, Currency } from "gt-next";
import { pricingTiers } from "@/data/pricing";

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <T>
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Membership Plans</h1>
        <p className="text-gray-500 mb-8 text-center">Choose the plan that fits your practice. No long-term commitments required.</p>
      </T>

      {/* Toggle */}
      <div className="flex items-center justify-center gap-3 mb-12">
        <T>
          <span className={`text-sm font-medium ${!annual ? "text-purple-700" : "text-gray-400"}`}>Monthly</span>
        </T>
        <button
          onClick={() => setAnnual(!annual)}
          className={`relative w-12 h-6 rounded-full transition-colors ${annual ? "bg-purple-600" : "bg-gray-300"}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${annual ? "translate-x-6" : ""}`}
          />
        </button>
        <T>
          <span className={`text-sm font-medium ${annual ? "text-purple-700" : "text-gray-400"}`}>Annual</span>
        </T>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {pricingTiers.map((tier) => {
          const price = tier.id === "dropin" ? tier.monthlyPrice : annual ? tier.annualPrice : tier.monthlyPrice;
          const isDropin = tier.id === "dropin";

          return (
            <div
              key={tier.id}
              className={`bg-white rounded-xl border-2 p-6 ${
                tier.highlighted
                  ? "border-purple-500 shadow-lg shadow-purple-100 relative"
                  : "border-purple-100"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                  <T>Most Popular</T>
                </div>
              )}
              <T>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{tier.name}</h2>
              </T>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-800">
                  <Currency currency="USD">{price}</Currency>
                </span>
                {!isDropin && (
                  <span className="text-sm text-gray-500">
                    <T>{annual && tier.id === "annual" ? " / year" : " / month"}</T>
                  </span>
                )}
                {isDropin && (
                  <span className="text-sm text-gray-500">
                    <T> / class</T>
                  </span>
                )}
              </div>
              <ul className="space-y-2 mb-6">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <T>
                      <span className="text-purple-500 flex-shrink-0">-</span>
                      {feature}
                    </T>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-purple-700 text-white hover:bg-purple-800"
                    : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                }`}
              >
                <T>Get Started</T>
              </button>
            </div>
          );
        })}
      </div>

      {/* Feature comparison */}
      <div className="mt-16">
        <T>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Compare Plans</h2>
        </T>
        <div className="bg-white rounded-xl border border-purple-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-purple-100">
                <T>
                  <th className="text-left p-4 text-gray-500 font-medium">Feature</th>
                  <th className="text-center p-4 text-gray-800 font-semibold">Drop-in</th>
                  <th className="text-center p-4 text-purple-700 font-semibold">Monthly</th>
                  <th className="text-center p-4 text-gray-800 font-semibold">Annual</th>
                </T>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Class access", dropin: "Single", monthly: "Unlimited", annual: "Unlimited" },
                { feature: "Mat storage", dropin: "-", monthly: "Free", annual: "Free" },
                { feature: "Guest passes", dropin: "-", monthly: "2 / month", annual: "4 / month" },
                { feature: "Workshops", dropin: "-", monthly: "Discounted", annual: "Free" },
                { feature: "Private sessions", dropin: "-", monthly: "-", annual: "Discounted" },
                { feature: "Early booking", dropin: "-", monthly: "-", annual: "Yes" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-purple-50 last:border-b-0">
                  <T>
                    <td className="p-4 text-gray-700 font-medium">{row.feature}</td>
                    <td className="p-4 text-center text-gray-500">{row.dropin}</td>
                    <td className="p-4 text-center text-gray-700">{row.monthly}</td>
                    <td className="p-4 text-center text-gray-700">{row.annual}</td>
                  </T>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
