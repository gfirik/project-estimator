"use client";

import { motion } from "framer-motion";
import { Receipt, Download, Trash2, Clock, Calendar } from "lucide-react";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { formatCurrency, formatDays, formatHours } from "@/app/lib/pricing";
import { useState } from "react";
import { ExportDialog } from "./export-dialog";

export function SummaryPanel() {
  const estimate = useEstimatorStore((state) => state.estimate);
  const clearAllFeatures = useEstimatorStore((state) => state.clearAllFeatures);
  const rateMode = useEstimatorStore((state) => state.rateMode);
  const hourlyRate = useEstimatorStore((state) => state.hourlyRate);
  const dailyRate = useEstimatorStore((state) => state.dailyRate);
  const [showExportDialog, setShowExportDialog] = useState(false);

  const selectedCount = estimate?.features.length || 0;

  return (
    <>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-lg border bg-card shadow-sm sticky top-20"
      >
        {/* Header */}
        <div className="border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Project Summary</h2>
            </div>
            {selectedCount > 0 && (
              <button
                onClick={clearAllFeatures}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" />
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {selectedCount === 0 ? (
            <div className="py-8 text-center">
              <div className="rounded-full bg-muted p-3 inline-flex mb-3">
                <Receipt className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">No features selected</p>
              <p className="text-xs text-muted-foreground mt-1">
                Select features from the catalog to see your estimate
              </p>
            </div>
          ) : (
            <>
              {/* Selected Features Count */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Selected Features</p>
                <p className="text-2xl font-bold">{selectedCount}</p>
              </div>

              {/* Total Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <Clock className="h-3 w-3" />
                    <span>Total Hours</span>
                  </div>
                  <p className="text-lg font-semibold">
                    {formatHours(estimate?.totalHours || 0)}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <Calendar className="h-3 w-3" />
                    <span>Total Days</span>
                  </div>
                  <p className="text-lg font-semibold">
                    {formatDays(estimate?.totalDays || 0)}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t" />

              {/* Rate Info */}
              <div>
                <p className="text-xs text-muted-foreground mb-1">Your Rate</p>
                <p className="text-sm font-medium">
                  {rateMode === "hours"
                    ? `${formatCurrency(hourlyRate)}/hour`
                    : `${formatCurrency(dailyRate)}/day`}
                </p>
              </div>

              {/* Total Cost */}
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <p className="text-xs text-muted-foreground mb-1">Estimated Total</p>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(estimate?.totalCost || 0)}
                </p>
              </div>

              {/* Actions */}
              <button
                onClick={() => setShowExportDialog(true)}
                className="w-full flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Download className="h-4 w-4" />
                Export Estimate
              </button>
            </>
          )}
        </div>
      </motion.div>

      <ExportDialog
        open={showExportDialog}
        onClose={() => setShowExportDialog(false)}
      />
    </>
  );
}
