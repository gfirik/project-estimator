import { create } from "zustand";
import { PricingConfig, ProjectEstimate, RateMode, calculateProjectEstimate } from "@/app/lib/pricing";
import {
  loadPricingConfig,
  loadSelectedFeatures,
  savePricingConfig,
  saveSelectedFeatures,
} from "@/app/lib/local-storage";

interface EstimatorState {
  // Configuration
  hourlyRate: number;
  dailyRate: number;
  rateMode: RateMode;

  // Selected features
  selectedFeatures: string[];

  // Search and filter
  searchQuery: string;
  expandedCategories: string[];

  // Computed estimate
  estimate: ProjectEstimate | null;

  // Actions
  setHourlyRate: (rate: number) => void;
  setDailyRate: (rate: number) => void;
  setRateMode: (mode: RateMode) => void;
  toggleFeature: (featureId: string) => void;
  selectFeature: (featureId: string) => void;
  deselectFeature: (featureId: string) => void;
  clearAllFeatures: () => void;
  setSearchQuery: (query: string) => void;
  toggleCategory: (categoryId: string) => void;
  expandAllCategories: () => void;
  collapseAllCategories: () => void;
  initializeFromLocalStorage: () => void;
  recalculateEstimate: () => void;
}

export const useEstimatorStore = create<EstimatorState>((set, get) => ({
  // Initial state
  hourlyRate: 50,
  dailyRate: 350,
  rateMode: "hours",
  selectedFeatures: [],
  searchQuery: "",
  expandedCategories: [],
  estimate: null,

  // Actions
  setHourlyRate: (rate: number) => {
    set({ hourlyRate: rate });
    const state = get();
    const config: PricingConfig = {
      hourlyRate: rate,
      dailyRate: state.dailyRate,
      mode: state.rateMode,
    };
    savePricingConfig(config);
    get().recalculateEstimate();
  },

  setDailyRate: (rate: number) => {
    set({ dailyRate: rate });
    const state = get();
    const config: PricingConfig = {
      hourlyRate: state.hourlyRate,
      dailyRate: rate,
      mode: state.rateMode,
    };
    savePricingConfig(config);
    get().recalculateEstimate();
  },

  setRateMode: (mode: RateMode) => {
    set({ rateMode: mode });
    const state = get();
    const config: PricingConfig = {
      hourlyRate: state.hourlyRate,
      dailyRate: state.dailyRate,
      mode,
    };
    savePricingConfig(config);
    get().recalculateEstimate();
  },

  toggleFeature: (featureId: string) => {
    const state = get();
    const isSelected = state.selectedFeatures.includes(featureId);

    const newSelectedFeatures = isSelected
      ? state.selectedFeatures.filter(id => id !== featureId)
      : [...state.selectedFeatures, featureId];

    set({ selectedFeatures: newSelectedFeatures });
    saveSelectedFeatures(newSelectedFeatures);
    get().recalculateEstimate();
  },

  selectFeature: (featureId: string) => {
    const state = get();
    if (!state.selectedFeatures.includes(featureId)) {
      const newSelectedFeatures = [...state.selectedFeatures, featureId];
      set({ selectedFeatures: newSelectedFeatures });
      saveSelectedFeatures(newSelectedFeatures);
      get().recalculateEstimate();
    }
  },

  deselectFeature: (featureId: string) => {
    const state = get();
    const newSelectedFeatures = state.selectedFeatures.filter(id => id !== featureId);
    set({ selectedFeatures: newSelectedFeatures });
    saveSelectedFeatures(newSelectedFeatures);
    get().recalculateEstimate();
  },

  clearAllFeatures: () => {
    set({ selectedFeatures: [] });
    saveSelectedFeatures([]);
    get().recalculateEstimate();
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  toggleCategory: (categoryId: string) => {
    const state = get();
    const isExpanded = state.expandedCategories.includes(categoryId);

    const newExpandedCategories = isExpanded
      ? state.expandedCategories.filter(id => id !== categoryId)
      : [...state.expandedCategories, categoryId];

    set({ expandedCategories: newExpandedCategories });
  },

  expandAllCategories: () => {
    // This will be set when categories are loaded
    set({ expandedCategories: [] }); // Will be populated by component
  },

  collapseAllCategories: () => {
    set({ expandedCategories: [] });
  },

  initializeFromLocalStorage: () => {
    const config = loadPricingConfig();
    const features = loadSelectedFeatures();

    set({
      hourlyRate: config.hourlyRate,
      dailyRate: config.dailyRate,
      rateMode: config.mode,
      selectedFeatures: features,
    });

    get().recalculateEstimate();
  },

  recalculateEstimate: () => {
    const state = get();
    const config: PricingConfig = {
      hourlyRate: state.hourlyRate,
      dailyRate: state.dailyRate,
      mode: state.rateMode,
    };

    const estimate = calculateProjectEstimate(state.selectedFeatures, config);
    set({ estimate });
  },
}));
