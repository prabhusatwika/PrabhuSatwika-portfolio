"use client";

import { useState } from "react";
import { GitBranch, TrendingUp, Workflow, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

const RAG_STAGES = [
  {
    id: "ingest",
    step: "01",
    label: "Repository Parsing & Chunking",
    detail:
      "Parses public GitHub repositories into structured, context-preserving code chunks.",
    stack: "Python · FastAPI",
  },
  {
    id: "hybrid",
    step: "02",
    label: "Dense Vector + BM25 Retrieval",
    detail:
      "Combines BAAI/bge-small-en-v1.5 embeddings in ChromaDB with lexical BM25 keyword search.",
    stack: "ChromaDB · BGE · BM25",
  },
  {
    id: "rerank",
    step: "03",
    label: "RRF & Cross-Encoder Reranking",
    detail:
      "Merges candidate rankings via Reciprocal Rank Fusion and scores precision with a Cross-Encoder.",
    stack: "RRF · Cross-Encoder",
  },
  {
    id: "generate",
    step: "04",
    label: "Local LLM Synthesis",
    detail:
      "Generates grounded, repository-aware answers using Llama 3.2 served locally via Ollama.",
    stack: "Ollama · Llama 3.2",
  },
];

export function GitAnalyzerVisual() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <div className="rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#191919]">
          <GitBranch className="h-3.5 w-3.5 text-[#A85D43]" />
          <span>Architecture Diagram — Hybrid RAG Pipeline</span>
        </div>
        <span className="font-mono text-[11px] text-[#737373]">Interactive</span>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {RAG_STAGES.map((stage, idx) => {
          const isActive = activeStage === idx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(idx)}
              className={cn(
                "rounded-md border p-3.5 text-left transition-colors duration-200",
                isActive
                  ? "border-[#A85D43] bg-white"
                  : "border-[#E5E2DC] bg-white/50 hover:bg-white"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-[#A85D43]">
                  STAGE {stage.step}
                </span>
                <span className="font-mono text-[10px] text-[#737373]">
                  {stage.stack}
                </span>
              </div>
              <p className="mt-1.5 font-display text-sm font-bold text-[#191919]">
                {stage.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#737373]">
                {stage.detail}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-md border border-[#E5E2DC] bg-white px-4 py-3 font-mono text-xs text-[#191919]">
        <span className="text-[#737373]">Selected Stage: </span>
        <span className="font-medium text-[#A85D43]">
          {RAG_STAGES[activeStage].label}
        </span>
      </div>
    </div>
  );
}

export function StockIntelligenceVisual() {
  const [mode, setMode] = useState<"trend" | "sentiment" | "regime">("trend");

  return (
    <div className="rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#191919]">
          <TrendingUp className="h-3.5 w-3.5 text-[#A85D43]" />
          <span>Interface Mockup — Analytics</span>
        </div>
        <div className="flex gap-1">
          {(["trend", "sentiment", "regime"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={cn(
                "rounded px-2.5 py-1 font-mono text-[10px] uppercase transition-colors",
                mode === tab
                  ? "bg-[#191919] text-[#F7F6F2]"
                  : "border border-[#E5E2DC] bg-white text-[#737373] hover:text-[#191919]"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-md border border-[#E5E2DC] bg-white p-4">
        <svg
          viewBox="0 0 300 96"
          className="h-28 w-full overflow-visible"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="24"
            x2="300"
            y2="24"
            stroke="#E5E2DC"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="54"
            x2="300"
            y2="54"
            stroke="#E5E2DC"
            strokeDasharray="3 3"
          />
          <path
            d={
              mode === "trend"
                ? "M 0 76 Q 45 64, 85 68 T 165 44 T 235 34 T 300 16"
                : mode === "sentiment"
                ? "M 0 66 Q 55 38, 110 52 T 210 26 T 300 20"
                : "M 0 78 L 65 62 L 130 66 L 190 40 L 245 45 L 300 18"
            }
            fill="none"
            stroke="#A85D43"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <p className="mt-2 font-mono text-[11px] text-[#737373]">
          {mode === "trend" && "Next-day price prediction · Scikit-learn"}
          {mode === "sentiment" && "News sentiment scoring · NLP pipeline"}
          {mode === "regime" && "Market regime classification · yFinance"}
        </p>
      </div>
    </div>
  );
}

export function AgentMakerVisual() {
  const [selected, setSelected] = useState("agent");

  const nodes = [
    { id: "trigger", label: "01. Input Trigger", sub: "Prompt & Context" },
    { id: "agent", label: "02. AI Agent Node", sub: "React Flow Graph" },
    { id: "convex", label: "03. Convex Sync", sub: "Persistent State" },
  ];

  return (
    <div className="rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] p-5">
      <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#191919]">
          <Workflow className="h-3.5 w-3.5 text-[#A85D43]" />
          <span>Interface Mockup — Node Canvas</span>
        </div>
        <span className="font-mono text-[10px] text-[#737373]">
          React Flow
        </span>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => setSelected(node.id)}
            className={cn(
              "rounded-md border p-3 text-left transition-colors",
              selected === node.id
                ? "border-[#A85D43] bg-white"
                : "border-[#E5E2DC] bg-white/50 hover:bg-white"
            )}
          >
            <p className="font-mono text-[11px] font-medium text-[#191919]">
              {node.label}
            </p>
            <p className="mt-1 font-mono text-[10px] text-[#737373]">
              {node.sub}
            </p>
          </button>
        ))}
      </div>

      <p className="mt-3 font-mono text-[11px] text-[#737373]">
        Clerk Authentication · Drag-and-Drop Workflow Builder
      </p>
    </div>
  );
}

export function QuickGigVisual() {
  return (
    <div className="rounded-lg border border-[#E5E2DC] bg-[#F7F6F2] p-5">
      <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#191919]">
          <Smartphone className="h-3.5 w-3.5 text-[#A85D43]" />
          <span>Interface Mockup — Mobile Client</span>
        </div>
        <span className="font-mono text-[10px] text-[#737373]">
          Expo · iOS &amp; Android
        </span>
      </div>

      <div className="mt-4 rounded-md border border-[#E5E2DC] bg-white p-4">
        <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-2.5">
          <span className="font-display text-xs font-bold text-[#191919]">
            QuickGig Feed
          </span>
          <span className="rounded bg-[#F7F6F2] px-2 py-0.5 font-mono text-[10px] text-[#191919]">
            Firebase Sync
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-2 font-mono text-[11px] text-[#191919]">
            Cross-platform native navigation &amp; state
          </div>
          <div className="rounded border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-2 font-mono text-[11px] text-[#737373]">
            Firestore real-time data persistence
          </div>
        </div>
      </div>
    </div>
  );
}
