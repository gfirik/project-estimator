"use client";

import { motion } from "framer-motion";
import { Search, X, Layers, RotateCcw } from "lucide-react";
import { featureCategories } from "@/app/lib/feature-data";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { FeatureCategory } from "./feature-category";
import { useEffect, useMemo } from "react";

export function FeatureSelector() {
  const searchQuery = useEstimatorStore((state) => state.searchQuery);
  const setSearchQuery = useEstimatorStore((state) => state.setSearchQuery);
  const expandedCategories = useEstimatorStore((state) => state.expandedCategories);
  const toggleCategory = useEstimatorStore((state) => state.toggleCategory);
  const selectedFeatures = useEstimatorStore((state) => state.selectedFeatures);
  const clearAllFeatures = useEstimatorStore((state) => state.clearAllFeatures);

  // Filter categories based on search
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return featureCategories;
    }

    const query = searchQuery.toLowerCase();

    return featureCategories
      .map((category) => ({
        ...category,
        features: category.features.filter(
          (feature) =>
            feature.name.toLowerCase().includes(query) ||
            category.name.toLowerCase().includes(query)
        ),
      }))
      .filter((category) => category.features.length > 0);
  }, [searchQuery]);

  // Auto-expand categories when searching
  useEffect(() => {
    if (searchQuery.trim() && filteredCategories.length > 0) {
      filteredCategories.forEach((category) => {
        if (!expandedCategories.includes(category.id)) {
          toggleCategory(category.id);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, filteredCategories]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="flex flex-col h-full overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Feature Catalog</h2>
          <span className="text-xs text-muted-foreground">
            ({featureCategories.length} categories)
          </span>
        </div>

        {/* Reset Button - Only show when features are selected */}
        {selectedFeatures.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={clearAllFeatures}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-destructive hover:text-destructive/90 border border-destructive/20 hover:border-destructive/40 rounded-md bg-destructive/5 hover:bg-destructive/10 transition-all"
            title="Clear all selections"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset ({selectedFeatures.length})</span>
          </motion.button>
        )}
      </div>

      {/* Search Bar */}
      <div className="mb-4 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border bg-background pl-9 pr-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Categories List - Scrollable */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 min-h-0">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <FeatureCategory key={category.id} category={category} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-3 mb-3">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">No features found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your search query
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
