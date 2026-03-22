import React from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  status: "ongoing" | "completed";
  images: string[];
  location?: string;
  createdAt: string;
  updatedAt?: string;
  authorId: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  images?: string[];
  coverImage?: string;
  authorId: string;
  createdAt: string;
  updatedAt?: string;
  tags?: string[];
}

export interface UserProfile {
  email: string;
  role: "admin" | "user";
  displayName?: string;
}

export interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  external?: boolean;
}

export interface HeroMetric {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  actions: HeroAction[];
  metrics: HeroMetric[];
}

export type HouseType = "basic" | "standard" | "premium";

export interface ConstructionCostRequest {
  houseType: HouseType;
  area: number;
  pincode: string;
  floors?: number;
  interior?: boolean;
  userId?: string;
}

export interface ConstructionCostBreakdown {
  cement: number;
  steel: number;
  sand: number;
  bricks: number;
  finishing: number;
  labor: number;
}

export interface ConstructionCostResult {
  totalCost: number;
  costPerSqFt: number;
  area: number;
  houseType: HouseType;
  pincode: string;
  floors: number;
  interior: boolean;
  baseRate: number;
  metroAdjustmentPercent: number;
  floorAdjustmentPercent: number;
  interiorAdjustmentPercent: number;
  contingency: number;
  approvalsAndArchitectFees: number;
  temporaryInfrastructure: number;
  breakdown: ConstructionCostBreakdown;
  breakdownPercentages: ConstructionCostBreakdown;
}
