"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, FileJson, FileText, FileDown, Copy, Check } from "lucide-react";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { formatCurrency, formatDays, formatHours } from "@/app/lib/pricing";
import { getCategoryByFeatureId } from "@/app/lib/feature-data";
import { useState } from "react";

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ExportDialog({ open, onClose }: ExportDialogProps) {
  const estimate = useEstimatorStore((state) => state.estimate);
  const hourlyRate = useEstimatorStore((state) => state.hourlyRate);
  const dailyRate = useEstimatorStore((state) => state.dailyRate);
  const rateMode = useEstimatorStore((state) => state.rateMode);
  const [copied, setCopied] = useState(false);

  const generateJSON = () => {
    return JSON.stringify(
      {
        estimate: {
          totalCost: estimate?.totalCost || 0,
          totalHours: estimate?.totalHours || 0,
          totalDays: estimate?.totalDays || 0,
          rateMode,
          hourlyRate,
          dailyRate,
        },
        features: estimate?.features.map((f) => ({
          id: f.featureId,
          name: f.featureName,
          category: getCategoryByFeatureId(f.featureId)?.name,
          hours: f.hours,
          complexity: f.complexity,
          adjustedHours: f.adjustedHours,
          cost: f.cost,
        })),
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    );
  };

  const generateText = () => {
    const lines = [
      "PROJECT ESTIMATE",
      "=" .repeat(50),
      "",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      "SUMMARY",
      "-".repeat(50),
      `Selected Features: ${estimate?.features.length || 0}`,
      `Total Hours: ${formatHours(estimate?.totalHours || 0)}`,
      `Total Days: ${formatDays(estimate?.totalDays || 0)}`,
      `Your Rate: ${rateMode === "hours" ? `${formatCurrency(hourlyRate)}/hour` : `${formatCurrency(dailyRate)}/day`}`,
      `ESTIMATED TOTAL: ${formatCurrency(estimate?.totalCost || 0)}`,
      "",
      "FEATURE BREAKDOWN",
      "-".repeat(50),
    ];

    estimate?.features.forEach((feature) => {
      const category = getCategoryByFeatureId(feature.featureId);
      lines.push(
        `\n${feature.featureName}`,
        `  Category: ${category?.name || "Unknown"}`,
        `  Base Hours: ${feature.hours}h`,
        `  Complexity: ${feature.complexity}x`,
        `  Adjusted Hours: ${feature.adjustedHours}h`,
        `  Cost: ${formatCurrency(feature.cost)}`
      );
    });

    return lines.join("\n");
  };

  const handleDownload = (format: "json" | "txt") => {
    const content = format === "json" ? generateJSON() : generateText();
    const blob = new Blob([content], { type: format === "json" ? "application/json" : "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `project-estimate-${Date.now()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg"
          >
            <div className="rounded-lg border bg-card shadow-lg">
              {/* Header */}
              <div className="flex items-center justify-between border-b p-4">
                <div>
                  <h2 className="text-lg font-semibold">Export Estimate</h2>
                  <p className="text-xs text-muted-foreground mt-1">
                    Download or copy your project estimate
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-md p-1 hover:bg-accent transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* JSON Export */}
                <button
                  onClick={() => handleDownload("json")}
                  className="w-full flex items-center gap-3 rounded-md border p-4 hover:bg-accent/50 transition-colors text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <FileJson className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Export as JSON</p>
                    <p className="text-xs text-muted-foreground">
                      Machine-readable format for integrations
                    </p>
                  </div>
                  <FileDown className="h-4 w-4 text-muted-foreground" />
                </button>

                {/* Text Export */}
                <button
                  onClick={() => handleDownload("txt")}
                  className="w-full flex items-center gap-3 rounded-md border p-4 hover:bg-accent/50 transition-colors text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10">
                    <FileText className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Export as Text</p>
                    <p className="text-xs text-muted-foreground">
                      Human-readable format for sharing
                    </p>
                  </div>
                  <FileDown className="h-4 w-4 text-muted-foreground" />
                </button>

                {/* Copy to Clipboard */}
                <button
                  onClick={handleCopy}
                  className="w-full flex items-center gap-3 rounded-md border p-4 hover:bg-accent/50 transition-colors text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                    {copied ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <Copy className="h-5 w-5 text-purple-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {copied ? "Copied!" : "Copy to Clipboard"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {copied ? "Text copied successfully" : "Copy as plain text"}
                    </p>
                  </div>
                  {!copied && <Copy className="h-4 w-4 text-muted-foreground" />}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
