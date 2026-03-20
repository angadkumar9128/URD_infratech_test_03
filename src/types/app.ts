import React from "react";

export interface Project {
  id: string;
  title: string;
  description: string;
  status: "ongoing" | "completed";
  images: string[];
  location?: string;
  createdAt: string;
  authorId: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  coverImage?: string;
  authorId: string;
  createdAt: string;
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
