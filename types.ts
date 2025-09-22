export enum View {
    HOME = 'HOME',
    CARE_PLANS_HOME = 'CARE_PLANS_HOME',
    INDIVIDUAL_PLAN = 'INDIVIDUAL_PLAN',
    TASK_FLOW = 'TASK_FLOW',
    PURCHASE_FLOW = 'PURCHASE_FLOW',
    AI_COACH = 'AI_COACH',
    STATS = 'STATS',
    FEED = 'FEED',
}

export enum Category {
    PREMIUM = 'Premium',
    LIFESTYLE = 'Lifestyle & Nutrition',
    MENTAL_WELLNESS = 'Mental Wellness',
    MENS_HEALTH = 'Men’s Health',
    WOMENS_HEALTH = 'Women’s Health',
}

export enum TaskCategory {
    NUTRITION = 'Nutrition',
    PHYSICAL = 'Physical Health',
    MENTAL = 'Mental Health',
    CONTENT = 'Content',
}

export interface Task {
    id: number;
    title: string;
    subtitle: string;
    category: TaskCategory;
    timeRequired: number; // in minutes
    description: string;
    steps: string[];
    whyItMatters: string;
    imageUrl: string;
}

export interface Coach {
    name: string;
    specialty: string;
    imageUrl: string;
}

export interface CarePlan {
    id: number;
    title: string;
    subtitle: string;
    tagline: string;
    category: Category;
    rating: number;
    reviews: number;
    price: number;
    imageUrl: string;
    description: string;
    benefits: { icon: string; text: string; }[];
    whatYouGet: { title: string; description: string; }[];
    painPoints: { icon: string; text: string; }[];
    tasks: Task[];
    duration: string;
    focusAreas: string[];
    level: string;
    hasFreeTrial: boolean;
    coaches: Coach[];
}

export interface User {
    name: string;
    walletBalance: number;
    subscribedPlanIds: number[];
    completedTasks: Record<number, number[]>; // planId -> completed taskIds
}

export interface Testimonial {
    id: number;
    name: string;
    text: string;
    imageUrl: string;
    plan: string;
}

export interface FeedItem {
  id: number;
  title: string;
  category: string;
  shortDescription: string;
  imageUrl: string;
  fullContent: string;
}

export enum PurchaseStatus {
    SUCCESS = 'SUCCESS',
    PENDING = 'PENDING',
    FAILURE = 'FAILURE',
}

export type NavigateFunction = (view: View, context?: any, options?: { replace?: boolean }) => void;