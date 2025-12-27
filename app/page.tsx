"use client";

import { useEffect } from "react";
import { TopBar } from "./components/top-bar";
import { RateSettings } from "./components/rate-settings";
import { FeatureSelector } from "./components/feature-selector";
import { ArchitectureDiagram } from "./components/architecture-diagram";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { featureCategories } from "./lib/feature-data";

export default function Home() {
  const initializeFromLocalStorage = useEstimatorStore(
    (state) => state.initializeFromLocalStorage
  );
  const expandedCategories = useEstimatorStore((state) => state.expandedCategories);
  const toggleCategory = useEstimatorStore((state) => state.toggleCategory);

  // Initialize from localStorage on mount
  useEffect(() => {
    initializeFromLocalStorage();

    // Expand first few categories by default if none are expanded
    if (expandedCategories.length === 0) {
      featureCategories.slice(0, 3).forEach((category) => {
        toggleCategory(category.id);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <TopBar />

      <main className="flex-1 flex flex-col container mx-auto px-4 py-6 overflow-hidden">
        {/* Inline Rate Settings Bar with Summary */}
        <div className="mb-6 rounded-lg border bg-card p-4 shadow-sm flex-shrink-0">
          <RateSettings />
        </div>

        {/* Main Two-Column Layout - Narrow Left, WIDE Right */}
        <div className="grid grid-cols-1 xl:grid-cols-10 gap-6 flex-1 overflow-hidden">
          {/* Left Column - Feature Selector (Narrow sidebar) */}
          <div className="xl:col-span-4 flex flex-col overflow-hidden">
            <FeatureSelector />
          </div>

          {/* Right Column - Architecture Diagram (DOMINANT) */}
          <div className="xl:col-span-6 flex flex-col overflow-hidden">
            <ArchitectureDiagram />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 text-center text-xs text-muted-foreground border-t pt-4 flex-shrink-0">
          <p>
            Built with Next.js, TailwindCSS, Zustand, ReactFlow & Framer Motion
          </p>
          <p className="mt-1">All data is stored locally in your browser</p>
        </footer>
      </main>
    </div>
  );
}
