"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { TIERS } from "@/lib/data";

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="flex flex-col items-center">
      {/* Billing toggle */}
      <div className="mb-10 flex items-center gap-3 rounded-full border border-border bg-surface p-1 text-sm">
        <button
          onClick={() => setAnnual(false)}
          className={`rounded-full px-4 py-1.5 transition ${
            !annual ? "bg-accent text-white" : "text-muted hover:text-foreground"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setAnnual(true)}
          className={`rounded-full px-4 py-1.5 transition ${
            annual ? "bg-accent text-white" : "text-muted hover:text-foreground"
          }`}
        >
          Annual <span className="text-xs opacity-80">−20%</span>
        </button>
      </div>

      <div className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
        {TIERS.map((tier) => {
          const price = annual ? Math.round(tier.monthly * 0.8) : tier.monthly;
          return (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                tier.highlighted
                  ? "border-accent/50 bg-accent-soft/40"
                  : "border-border bg-surface"
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted">{tier.blurb}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="text-4xl font-bold tracking-tight">${price}</span>
                <span className="mb-1 text-sm text-muted">/mo</span>
              </div>
              <button
                className={`mt-5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  tier.highlighted
                    ? "bg-accent text-white hover:opacity-90"
                    : "border border-border-strong hover:bg-white/5"
                }`}
              >
                {tier.monthly === 0 ? "Start free" : "Start trial"}
              </button>
              <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-foreground/85">
                    <Check className="h-4 w-4 shrink-0 text-accent-2" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
