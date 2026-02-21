export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: number;
  annualPrice: number; // total annual price
  features: string[];
  highlighted?: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "dropin",
    name: "Drop-in",
    monthlyPrice: 25,
    annualPrice: 25,
    features: [
      "Single class access",
      "All yoga styles",
      "Mat rental available",
      "Locker room access",
    ],
  },
  {
    id: "monthly",
    name: "Monthly",
    monthlyPrice: 99,
    annualPrice: 89,
    highlighted: true,
    features: [
      "Unlimited classes",
      "All yoga styles",
      "Free mat storage",
      "Locker room access",
      "Guest passes (2 per month)",
      "Workshop discounts",
    ],
  },
  {
    id: "annual",
    name: "Annual",
    monthlyPrice: 79,
    annualPrice: 899,
    features: [
      "Unlimited classes",
      "All yoga styles",
      "Free mat storage",
      "Locker room access",
      "Guest passes (4 per month)",
      "Free workshops",
      "Private session discount",
      "Early booking access",
    ],
  },
];
