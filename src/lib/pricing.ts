export type Plan = {
  name: string
  audience: string
  summary: string
  price: { contract: number; rolling: number } | null
  highlights: string[]
}

export const plans: Plan[] = [
  {
    name: "Core",
    audience: "For one site",
    summary: "Checklists and temperature alerts for one site.",
    price: { contract: 49, rolling: 99 },
    highlights: ["Digital HACCP checklists", "Live temperature alerts", "Named audit trail", "PDF export", "Live chat support"],
  },
  {
    name: "Pro",
    audience: "For groups",
    summary: "Every site on one screen, plus allergen labels.",
    price: { contract: 89, rolling: 179 },
    highlights: ["Everything in Core", "Multi-site dashboard", "Allergen matrix and label printing", "EHO readiness score", "Clock-in, reporting and Xero"],
  },
  {
    name: "Enterprise",
    audience: "For chains",
    summary: "For large chains and franchises.",
    price: null,
    highlights: ["Everything in Pro", "Dedicated account manager", "Custom onboarding and training", "SLA support", "Custom integrations"],
  },
]

// true = included, string = included with a qualifier, false = not included. Order: Core, Pro, Enterprise.
export const comparison: { group: string; rows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] }[] = [
  {
    group: "Checks and temperatures",
    rows: [
      { label: "Digital HACCP checklists", values: [true, true, true] },
      { label: "Automatic temperature logging", values: [true, true, true] },
      { label: "Temperature alerts", values: [true, true, true] },
      { label: "Staff PIN login, unlimited staff", values: [true, true, true] },
      { label: "PDF export for inspections", values: [true, true, true] },
    ],
  },
  {
    group: "Allergens",
    rows: [
      { label: "Allergen matrix", values: [false, true, true] },
      { label: "Bluetooth label printing", values: [false, true, true] },
    ],
  },
  {
    group: "Running a group",
    rows: [
      { label: "Dashboard", values: ["One site", "All sites", "All sites"] },
      { label: "EHO readiness score", values: [false, true, true] },
      { label: "Staff clock-in and clock-out", values: [false, true, true] },
      { label: "Reporting and analytics", values: [false, true, true] },
      { label: "Xero integration", values: [false, true, true] },
      { label: "API access", values: [false, "Coming soon", "Coming soon"] },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Onboarding call and setup", values: [true, true, "Custom"] },
      { label: "Support channel", values: ["Live chat", "Priority WhatsApp", "Account manager"] },
      { label: "SLA", values: [false, false, true] },
    ],
  },
]
