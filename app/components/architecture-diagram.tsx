"use client";

import { useCallback, useEffect, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { useEstimatorStore } from "@/store/use-estimator-store";
import { getAllFeatures } from "@/app/lib/feature-data";

interface ArchitectureNode {
  id: string;
  label: string;
  color: string;
  position: { x: number; y: number };
}

const architectureNodeDefinitions: ArchitectureNode[] = [
  // Top layer - Client
  { id: "frontend", label: "Frontend", color: "#3b82f6", position: { x: 400, y: 50 } },

  // Second layer - Core services
  { id: "backend", label: "Backend API", color: "#8b5cf6", position: { x: 400, y: 180 } },
  { id: "authentication", label: "Auth", color: "#ef4444", position: { x: 650, y: 180 } },
  { id: "ai-services", label: "AI Services", color: "#ec4899", position: { x: 150, y: 180 } },

  // Third layer - Data & Storage
  { id: "database", label: "Database", color: "#10b981", position: { x: 200, y: 320 } },
  { id: "storage", label: "Storage", color: "#f59e0b", position: { x: 400, y: 320 } },
  { id: "real-time", label: "Real-Time", color: "#06b6d4", position: { x: 600, y: 320 } },

  // Fourth layer - Business services
  { id: "payments", label: "Payments", color: "#84cc16", position: { x: 100, y: 460 } },
  { id: "analytics", label: "Analytics", color: "#6366f1", position: { x: 300, y: 460 } },
  { id: "workflows", label: "Workflows", color: "#a855f7", position: { x: 500, y: 460 } },
  { id: "integrations", label: "Integrations", color: "#14b8a6", position: { x: 700, y: 460 } },

  // Bottom layer - Infrastructure
  { id: "infra", label: "Infrastructure", color: "#64748b", position: { x: 400, y: 600 } },
];

export function ArchitectureDiagram() {
  const selectedFeatures = useEstimatorStore((state) => state.selectedFeatures);

  // Determine which architecture nodes should be active
  const activeNodes = useMemo(() => {
    const nodes = new Set<string>();

    selectedFeatures.forEach((featureId) => {
      const allFeatures = getAllFeatures();
      const feature = allFeatures.find((f) => f.id === featureId);
      if (feature) {
        feature.architectureNodes.forEach((node) => nodes.add(node));
      }
    });

    return nodes;
  }, [selectedFeatures]);

  // Create ReactFlow nodes
  const initialNodes: Node[] = architectureNodeDefinitions.map((def) => {
    const isActive = activeNodes.has(def.id);

    return {
      id: def.id,
      type: "default",
      position: def.position,
      data: { label: def.label },
      style: {
        background: isActive ? def.color : "#e2e8f0",
        color: isActive ? "#ffffff" : "#64748b",
        border: `2px solid ${isActive ? def.color : "#cbd5e1"}`,
        borderRadius: "8px",
        padding: "12px 20px",
        fontSize: "14px",
        fontWeight: isActive ? "600" : "500",
        boxShadow: isActive ? `0 4px 12px ${def.color}40` : "0 2px 4px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
      },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    };
  });

  // Create edges between nodes
  const initialEdges: Edge[] = [
    { id: "e1", source: "frontend", target: "backend", animated: true },
    { id: "e2", source: "backend", target: "database", animated: true },
    { id: "e3", source: "backend", target: "storage", animated: true },
    { id: "e4", source: "backend", target: "authentication", animated: true },
    { id: "e5", source: "backend", target: "ai-services", animated: true },
    { id: "e6", source: "backend", target: "real-time", animated: true },
    { id: "e7", source: "backend", target: "payments", animated: true },
    { id: "e8", source: "backend", target: "analytics", animated: true },
    { id: "e9", source: "backend", target: "integrations", animated: true },
    { id: "e10", source: "backend", target: "workflows", animated: true },
    { id: "e11", source: "database", target: "infra", animated: true },
    { id: "e12", source: "storage", target: "infra", animated: true },
  ].map((edge) => ({
    ...edge,
    style: {
      stroke: activeNodes.has(edge.source) && activeNodes.has(edge.target) ? "#3b82f6" : "#e2e8f0",
      strokeWidth: activeNodes.has(edge.source) && activeNodes.has(edge.target) ? 2 : 1,
    },
    animated: activeNodes.has(edge.source) && activeNodes.has(edge.target),
  }));

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when selected features change
  useEffect(() => {
    setNodes((nds) =>
      nds.map((node) => {
        const isActive = activeNodes.has(node.id);
        const def = architectureNodeDefinitions.find((d) => d.id === node.id);

        return {
          ...node,
          style: {
            ...node.style,
            background: isActive ? def?.color : "#e2e8f0",
            color: isActive ? "#ffffff" : "#64748b",
            border: `2px solid ${isActive ? def?.color : "#cbd5e1"}`,
            fontWeight: isActive ? "600" : "500",
            boxShadow: isActive ? `0 4px 12px ${def?.color}40` : "0 2px 4px rgba(0,0,0,0.1)",
          },
        };
      })
    );

    setEdges((eds) =>
      eds.map((edge) => ({
        ...edge,
        style: {
          ...edge.style,
          stroke: activeNodes.has(edge.source) && activeNodes.has(edge.target) ? "#3b82f6" : "#e2e8f0",
          strokeWidth: activeNodes.has(edge.source) && activeNodes.has(edge.target) ? 2 : 1,
        },
        animated: activeNodes.has(edge.source) && activeNodes.has(edge.target),
      }))
    );
  }, [activeNodes, setNodes, setEdges]);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="rounded-lg border bg-card shadow-sm overflow-hidden h-full flex flex-col"
    >
      {/* Header */}
      <div className="border-b p-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Network className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">System Architecture</h2>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Real-time visualization of your project's architecture
        </p>
      </div>

      {/* Diagram */}
      <div className="flex-1 bg-accent/20 min-h-0">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          minZoom={0.4}
          maxZoom={1.5}
          defaultViewport={{ x: 0, y: 0, zoom: 0.7 }}
        >
          <Background />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              const isActive = activeNodes.has(node.id);
              const def = architectureNodeDefinitions.find((d) => d.id === node.id);
              return isActive ? def?.color || "#3b82f6" : "#e2e8f0";
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
          />
        </ReactFlow>
      </div>

      {/* Legend */}
      <div className="border-t p-4 flex-shrink-0">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">Active Component</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-muted" />
              <span className="text-muted-foreground">Inactive Component</span>
            </div>
          </div>
          <span className="text-muted-foreground">
            {activeNodes.size} / {architectureNodeDefinitions.length} components active
          </span>
        </div>
      </div>
    </motion.div>
  );
}
