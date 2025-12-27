"use client";

import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { Feature } from "@/app/lib/feature-data";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { cn } from "@/app/lib/utils";
import { getComplexityColor, getComplexityLabel } from "@/app/lib/pricing";

interface FeatureItemProps {
  feature: Feature;
  index: number;
}

export function FeatureItem({ feature, index }: FeatureItemProps) {
  const selectedFeatures = useEstimatorStore((state) => state.selectedFeatures);
  const toggleFeature = useEstimatorStore((state) => state.toggleFeature);

  const isSelected = selectedFeatures.includes(feature.id);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.02 }}
    >
      <button
        onClick={() => toggleFeature(feature.id)}
        className={cn(
          "w-full text-left rounded-md border p-3 transition-all hover:shadow-md",
          isSelected
            ? "bg-primary/5 border-primary shadow-sm"
            : "bg-card border-border hover:border-primary/50"
        )}
      >
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <div
            className={cn(
              "mt-0.5 flex h-5 w-5 items-center justify-center rounded border-2 transition-colors",
              isSelected
                ? "border-primary bg-primary"
                : "border-muted-foreground/30"
            )}
          >
            {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-medium leading-tight">{feature.name}</h4>
              <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                <Clock className="h-3 w-3" />
                <span>{feature.hours}h</span>
              </div>
            </div>

            <div className="mt-1 flex items-center gap-2 text-xs">
              <span className={cn("font-medium", getComplexityColor(feature.complexity))}>
                {getComplexityLabel(feature.complexity)}
              </span>
              <span className="text-muted-foreground">
                ×{feature.complexity} = {feature.hours * feature.complexity}h
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.div>
  );
}
