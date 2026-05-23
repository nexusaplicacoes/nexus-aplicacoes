export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  mockupType: "browser" | "phone" | "dashboard";
  primaryColor: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name
  features: string[];
  basePrice?: number;
  multiplier?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Differential {
  title: string;
  description: string;
  iconName: string;
}

export interface BudgetConfig {
  serviceTypes: { id: string; name: string; icon: string; basePrice: number }[];
  complexityLevels: { id: string; name: string; multiplier: number; description: string }[];
  deadlines: { id: string; name: string; multiplier: number; description: string }[];
  addons: { id: string; name: string; price: number; description: string }[];
}
