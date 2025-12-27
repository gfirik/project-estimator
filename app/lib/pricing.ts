import { Feature, getFeatureById } from "./feature-data";

export type RateMode = "hours" | "days";

export interface PricingConfig {
  hourlyRate: number;
  dailyRate: number;
  mode: RateMode;
}

export interface FeatureCost {
  featureId: string;
  featureName: string;
  hours: number;
  complexity: number;
  baseHours: number;
  adjustedHours: number;
  cost: number;
}

export interface ProjectEstimate {
  features: FeatureCost[];
  totalHours: number;
  totalDays: number;
  totalCost: number;
  effectiveRate: number;
  mode: RateMode;
}

const HOURS_PER_DAY = 7;

/**
 * Calculate the cost for a single feature
 */
export function calculateFeatureCost(
  feature: Feature,
  config: PricingConfig
): FeatureCost {
  const adjustedHours = feature.hours * feature.complexity;
  const effectiveRate = config.mode === "hours" ? config.hourlyRate : config.hourlyRate;
  const cost = adjustedHours * effectiveRate;

  return {
    featureId: feature.id,
    featureName: feature.name,
    hours: feature.hours,
    complexity: feature.complexity,
    baseHours: feature.hours,
    adjustedHours,
    cost,
  };
}

/**
 * Calculate total project estimate for selected features
 */
export function calculateProjectEstimate(
  selectedFeatureIds: string[],
  config: PricingConfig
): ProjectEstimate {
  const features: FeatureCost[] = [];
  let totalHours = 0;

  // Calculate cost for each selected feature
  for (const featureId of selectedFeatureIds) {
    const feature = getFeatureById(featureId);
    if (feature) {
      const featureCost = calculateFeatureCost(feature, config);
      features.push(featureCost);
      totalHours += featureCost.adjustedHours;
    }
  }

  // Determine effective rate based on mode
  let effectiveRate: number;
  let totalCost: number;

  if (config.mode === "days") {
    const totalDays = totalHours / HOURS_PER_DAY;
    effectiveRate = config.dailyRate / HOURS_PER_DAY;
    totalCost = totalDays * config.dailyRate;
  } else {
    effectiveRate = config.hourlyRate;
    totalCost = totalHours * config.hourlyRate;
  }

  const totalDays = totalHours / HOURS_PER_DAY;

  return {
    features,
    totalHours,
    totalDays,
    totalCost,
    effectiveRate,
    mode: config.mode,
  };
}

/**
 * Format currency
 */
export function formatCurrency(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format hours to a readable string
 */
export function formatHours(hours: number): string {
  if (hours < 1) {
    return `${Math.round(hours * 60)} min`;
  }
  return `${Math.round(hours)} hrs`;
}

/**
 * Format days to a readable string
 */
export function formatDays(days: number): string {
  if (days < 1) {
    return `${Math.round(days * HOURS_PER_DAY)} hrs`;
  }
  const wholeDays = Math.floor(days);
  const remainingHours = Math.round((days - wholeDays) * HOURS_PER_DAY);

  if (remainingHours === 0) {
    return `${wholeDays} ${wholeDays === 1 ? "day" : "days"}`;
  }

  return `${wholeDays}d ${remainingHours}h`;
}

/**
 * Get a complexity label
 */
export function getComplexityLabel(complexity: number): string {
  if (complexity === 1) return "Simple";
  if (complexity === 1.5) return "Moderate";
  if (complexity === 2) return "Complex";
  return "Unknown";
}

/**
 * Get a complexity color
 */
export function getComplexityColor(complexity: number): string {
  if (complexity === 1) return "text-green-600";
  if (complexity === 1.5) return "text-yellow-600";
  if (complexity === 2) return "text-red-600";
  return "text-gray-600";
}
