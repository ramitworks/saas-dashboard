/** Static mock data for the marketing site and dashboard demo. */

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  Bell,
  Gauge,
  Globe,
  Lock,
  Plug,
  Users,
} from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const FEATURES: Feature[] = [
  {
    icon: BarChart3,
    title: "Real-time dashboards",
    body: "Watch metrics update live. No more waiting on overnight batch jobs to know how you're doing.",
  },
  {
    icon: Users,
    title: "Cohort analysis",
    body: "Group users by behaviour and see exactly where they activate, retain, or drop off.",
  },
  {
    icon: Plug,
    title: "50+ integrations",
    body: "Connect your warehouse, CRM, payment provider and product in a couple of clicks.",
  },
  {
    icon: Bell,
    title: "Smart alerts",
    body: "Get notified the moment a metric moves beyond the threshold you care about.",
  },
  {
    icon: Lock,
    title: "SOC 2 & GDPR",
    body: "Enterprise-grade security and data residency controls baked in from day one.",
  },
  {
    icon: Globe,
    title: "Global edge",
    body: "Sub-100ms queries from anywhere thanks to a globally distributed query layer.",
  },
];

export type Tier = {
  name: string;
  monthly: number;
  blurb: string;
  features: string[];
  highlighted?: boolean;
};

export const TIERS: Tier[] = [
  {
    name: "Starter",
    monthly: 0,
    blurb: "For side-projects and early experiments.",
    features: ["Up to 10k events / mo", "3 dashboards", "7-day history", "Community support"],
  },
  {
    name: "Growth",
    monthly: 49,
    blurb: "For teams shipping fast and scaling up.",
    features: [
      "Up to 5M events / mo",
      "Unlimited dashboards",
      "1-year history",
      "Smart alerts",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthly: 199,
    blurb: "For organisations with advanced needs.",
    features: [
      "Unlimited events",
      "SSO & SAML",
      "Data residency",
      "Dedicated CSM",
      "99.99% SLA",
    ],
  },
];

/* ---------- Dashboard data ---------- */

export type Kpi = {
  label: string;
  value: string;
  delta: number; // percent, positive or negative
  icon: LucideIcon;
  series: number[];
};

export const KPIS: Kpi[] = [
  {
    label: "Revenue",
    value: "$48,250",
    delta: 12.4,
    icon: Gauge,
    series: [22, 25, 24, 30, 28, 34, 38, 36, 42, 48],
  },
  {
    label: "Active users",
    value: "8,942",
    delta: 8.1,
    icon: Users,
    series: [60, 64, 62, 70, 74, 73, 80, 86, 84, 89],
  },
  {
    label: "Conversion",
    value: "3.8%",
    delta: 2.3,
    icon: Activity,
    series: [3.1, 3.0, 3.3, 3.2, 3.5, 3.4, 3.6, 3.7, 3.6, 3.8],
  },
  {
    label: "Churn",
    value: "1.2%",
    delta: -0.6,
    icon: BarChart3,
    series: [2.0, 1.9, 1.8, 1.7, 1.6, 1.5, 1.5, 1.4, 1.3, 1.2],
  },
];

// 12 months of revenue (in $k)
export const REVENUE_SERIES = [
  18, 22, 20, 27, 31, 29, 35, 40, 38, 44, 46, 52,
];
export const REVENUE_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const CHANNELS: { label: string; value: number }[] = [
  { label: "Organic", value: 4200 },
  { label: "Referral", value: 3100 },
  { label: "Paid", value: 2600 },
  { label: "Social", value: 1900 },
  { label: "Email", value: 1400 },
];

export type Transaction = {
  id: string;
  customer: string;
  email: string;
  amount: string;
  status: "Paid" | "Pending" | "Failed";
  date: string;
};

export const TRANSACTIONS: Transaction[] = [
  { id: "#A1043", customer: "Aarav Mehta", email: "aarav@acme.io", amount: "$1,290", status: "Paid", date: "Jun 18" },
  { id: "#A1042", customer: "Sofia Rossi", email: "sofia@northwind.com", amount: "$540", status: "Paid", date: "Jun 18" },
  { id: "#A1041", customer: "Liam Chen", email: "liam@globex.dev", amount: "$980", status: "Pending", date: "Jun 17" },
  { id: "#A1040", customer: "Maya Patel", email: "maya@initech.co", amount: "$2,150", status: "Paid", date: "Jun 17" },
  { id: "#A1039", customer: "Noah Williams", email: "noah@umbrella.io", amount: "$320", status: "Failed", date: "Jun 16" },
  { id: "#A1038", customer: "Emma Garcia", email: "emma@hooli.com", amount: "$760", status: "Paid", date: "Jun 16" },
];
