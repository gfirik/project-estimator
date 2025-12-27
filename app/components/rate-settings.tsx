"use client";

import { motion } from "framer-motion";
import { DollarSign, TrendingUp, Clock, Package } from "lucide-react";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { cn } from "@/app/lib/utils";
import { formatCurrency, formatHours } from "@/app/lib/pricing";

export function RateSettings() {
  const hourlyRate = useEstimatorStore((state) => state.hourlyRate);
  const dailyRate = useEstimatorStore((state) => state.dailyRate);
  const rateMode = useEstimatorStore((state) => state.rateMode);
  const estimate = useEstimatorStore((state) => state.estimate);
  const setHourlyRate = useEstimatorStore((state) => state.setHourlyRate);
  const setDailyRate = useEstimatorStore((state) => state.setDailyRate);
  const setRateMode = useEstimatorStore((state) => state.setRateMode);

  const selectedCount = estimate?.features.length || 0;
  const totalCost = estimate?.totalCost || 0;
  const totalHours = estimate?.totalHours || 0;

  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="flex items-center justify-between gap-6 flex-wrap"
    >
      <div className="flex items-center gap-4 flex-wrap">
        {/* Mode Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Mode:</span>
          <div className="flex gap-1 rounded-md border p-1">
            <button
              onClick={() => setRateMode("hours")}
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors",
                rateMode === "hours"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Hourly
            </button>
            <button
              onClick={() => setRateMode("days")}
              className={cn(
                "rounded px-3 py-1 text-xs font-medium transition-colors",
                rateMode === "days"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Daily
            </button>
          </div>
        </div>

        {/* Hourly Rate */}
        <div className="flex items-center gap-2">
          <label htmlFor="hourly-rate" className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            Hourly:
          </label>
          <div className="relative">
            <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <input
              id="hourly-rate"
              type="number"
              min="0"
              step="5"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(parseFloat(e.target.value) || 0)}
              className="w-24 rounded-md border bg-background pl-6 pr-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Daily Rate */}
        <div className="flex items-center gap-2">
          <label htmlFor="daily-rate" className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            Daily:
          </label>
          <div className="relative">
            <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <input
              id="daily-rate"
              type="number"
              min="0"
              step="10"
              value={dailyRate}
              onChange={(e) => setDailyRate(parseFloat(e.target.value) || 0)}
              className="w-24 rounded-md border bg-background pl-6 pr-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* Live Summary Stats */}
      {selectedCount > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-6 ml-auto"
        >
          {/* Features Count */}
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-primary" />
            <div>
              <p className="text-[10px] text-muted-foreground leading-none">Features</p>
              <p className="text-sm font-semibold mt-0.5">{selectedCount}</p>
            </div>
          </div>

          {/* Total Hours */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <div>
              <p className="text-[10px] text-muted-foreground leading-none">Hours</p>
              <p className="text-sm font-semibold mt-0.5">{Math.round(totalHours)}h</p>
            </div>
          </div>

          {/* Total Cost */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20">
            <TrendingUp className="h-4 w-4 text-primary" />
            <div>
              <p className="text-[10px] text-primary leading-none font-medium">Total Cost</p>
              <p className="text-lg font-bold text-primary mt-0.5">{formatCurrency(totalCost)}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
