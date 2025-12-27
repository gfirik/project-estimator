"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";
import * as Icons from "lucide-react";
import { FeatureCategory as FeatureCategoryType } from "@/app/lib/feature-data";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { FeatureItem } from "./feature-item";
import { cn } from "@/app/lib/utils";

interface FeatureCategoryProps {
  category: FeatureCategoryType;
}

export function FeatureCategory({ category }: FeatureCategoryProps) {
  const expandedCategories = useEstimatorStore((state) => state.expandedCategories);
  const toggleCategory = useEstimatorStore((state) => state.toggleCategory);
  const selectedFeatures = useEstimatorStore((state) => state.selectedFeatures);

  const isExpanded = expandedCategories.includes(category.id);

  // Get the icon component dynamically
  const IconComponent = (Icons as any)[category.icon] || Icons.Folder;

  // Count selected features in this category
  const selectedCount = category.features.filter((feature) =>
    selectedFeatures.includes(feature.id)
  ).length;

  return (
    <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
      {/* Category Header */}
      <button
        onClick={() => toggleCategory(category.id)}
        className="w-full flex items-center justify-between p-4 hover:bg-accent/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <IconComponent className="h-5 w-5 text-primary" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold">{category.name}</h3>
              {selectedCount > 0 && (
                <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {selectedCount}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {category.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {category.features.length} features
          </span>
          {isExpanded ? (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Features List */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t p-4 space-y-2 bg-accent/20">
              {category.features.map((feature, index) => (
                <FeatureItem key={feature.id} feature={feature} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
