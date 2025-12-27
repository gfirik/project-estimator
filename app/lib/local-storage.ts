import { PricingConfig, RateMode } from "./pricing";

const STORAGE_KEYS = {
  HOURLY_RATE: "estimator_hourly_rate",
  DAILY_RATE: "estimator_daily_rate",
  RATE_MODE: "estimator_rate_mode",
  SELECTED_FEATURES: "estimator_selected_features",
} as const;

/**
 * Check if we're running in the browser
 */
const isBrowser = typeof window !== "undefined";

/**
 * Save hourly rate to localStorage
 */
export function saveHourlyRate(rate: number): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.HOURLY_RATE, rate.toString());
  } catch (error) {
    console.error("Failed to save hourly rate:", error);
  }
}

/**
 * Load hourly rate from localStorage
 */
export function loadHourlyRate(defaultRate: number = 50): number {
  if (!isBrowser) return defaultRate;
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.HOURLY_RATE);
    if (stored) {
      const parsed = parseFloat(stored);
      return isNaN(parsed) ? defaultRate : parsed;
    }
  } catch (error) {
    console.error("Failed to load hourly rate:", error);
  }
  return defaultRate;
}

/**
 * Save daily rate to localStorage
 */
export function saveDailyRate(rate: number): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.DAILY_RATE, rate.toString());
  } catch (error) {
    console.error("Failed to save daily rate:", error);
  }
}

/**
 * Load daily rate from localStorage
 */
export function loadDailyRate(defaultRate: number = 350): number {
  if (!isBrowser) return defaultRate;
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.DAILY_RATE);
    if (stored) {
      const parsed = parseFloat(stored);
      return isNaN(parsed) ? defaultRate : parsed;
    }
  } catch (error) {
    console.error("Failed to load daily rate:", error);
  }
  return defaultRate;
}

/**
 * Save rate mode to localStorage
 */
export function saveRateMode(mode: RateMode): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.RATE_MODE, mode);
  } catch (error) {
    console.error("Failed to save rate mode:", error);
  }
}

/**
 * Load rate mode from localStorage
 */
export function loadRateMode(defaultMode: RateMode = "hours"): RateMode {
  if (!isBrowser) return defaultMode;
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.RATE_MODE);
    if (stored === "hours" || stored === "days") {
      return stored;
    }
  } catch (error) {
    console.error("Failed to load rate mode:", error);
  }
  return defaultMode;
}

/**
 * Save selected features to localStorage
 */
export function saveSelectedFeatures(featureIds: string[]): void {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEYS.SELECTED_FEATURES, JSON.stringify(featureIds));
  } catch (error) {
    console.error("Failed to save selected features:", error);
  }
}

/**
 * Load selected features from localStorage
 */
export function loadSelectedFeatures(): string[] {
  if (!isBrowser) return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SELECTED_FEATURES);
    if (stored) {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (error) {
    console.error("Failed to load selected features:", error);
  }
  return [];
}

/**
 * Save pricing config to localStorage
 */
export function savePricingConfig(config: PricingConfig): void {
  saveHourlyRate(config.hourlyRate);
  saveDailyRate(config.dailyRate);
  saveRateMode(config.mode);
}

/**
 * Load pricing config from localStorage
 */
export function loadPricingConfig(): PricingConfig {
  return {
    hourlyRate: loadHourlyRate(),
    dailyRate: loadDailyRate(),
    mode: loadRateMode(),
  };
}

/**
 * Clear all saved data
 */
export function clearAllData(): void {
  if (!isBrowser) return;
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error("Failed to clear data:", error);
  }
}
