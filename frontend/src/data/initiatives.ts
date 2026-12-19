export type InitiativeIcon = "graduation-cap" | "heart-pulse" | "users" | "life-buoy" | "hand-coins" | "utensils";

export interface Initiative {
  id: string;
  icon: InitiativeIcon;
  title: string;
  description: string;
}

/**
 * SUGGESTED focus areas only — not confirmed trust activities.
 * Edit or remove entries once the trust confirms its programmes.
 */
export const initiatives: Initiative[] = [
  {
    id: "education",
    icon: "graduation-cap",
    title: "Education Support",
    description: "A suggested focus area: helping learners access the schooling and learning resources they need.",
  },
  {
    id: "healthcare",
    icon: "heart-pulse",
    title: "Healthcare Assistance",
    description: "A suggested focus area: supporting families with access to essential healthcare.",
  },
  {
    id: "community",
    icon: "users",
    title: "Community Welfare",
    description: "A suggested focus area: strengthening neighbourhoods through shared responsibility and care.",
  },
  {
    id: "relief",
    icon: "life-buoy",
    title: "Emergency Relief",
    description: "A suggested focus area: standing with families in times of urgent need.",
  },
  {
    id: "financial",
    icon: "hand-coins",
    title: "Financial Assistance",
    description: "A suggested focus area: offering dignified support to those facing hardship.",
  },
  {
    id: "food",
    icon: "utensils",
    title: "Food Assistance",
    description: "A suggested focus area: helping ensure no household in the community goes hungry.",
  },
];
