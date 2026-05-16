// ─────────────────────────────────────────────
// THEME & STYLING CONSTANTS (Exact from Streamlit)
// ─────────────────────────────────────────────

export const PLOTLY_THEME = {
  paper_bgcolor: "rgba(0,0,0,0)",
  plot_bgcolor: "rgba(255,255,255,0.5)",
  font: { family: "Inter, sans-serif", color: "#000000", size: 15 },
  title_font: { color: "#000000", size: 20, family: "Inter", weight: "bold" },
};

export const DEFAULT_LEGEND = {
  bgcolor: "rgba(255, 255, 255, 0.6)",
  bordercolor: "rgba(0, 0, 0, 0.2)",
  borderwidth: 1,
  font: { color: "#000000", size: 12, weight: "bold" }
};

export const AXIS_STYLE = {
  gridcolor: "rgba(0,0,0,0.1)",
  zerolinecolor: "rgba(0,0,0,0.1)",
  color: "#000000",
  tickfont: { color: "#000000", size: 17, weight: "bold" },
  title_font: { color: "#000000", size: 19, weight: "bold" }
};

export const PALETTE = [
  "#3b82f6","#10b981","#f59e0b","#8b5cf6","#ef4444",
  "#14b8a6","#f97316","#ec4899","#6366f1","#84cc16",
  "#06b6d4","#a855f7","#d946ef","#eab308","#22d3ee"
];

export const PHASE_COLORS = {
  1: "#3b82f6",
  2: "#f59e0b",
  3: "#8b5cf6",
  4: "#ec4899",
};

export const ONGOING_COLOR = "#10b981";
export const VACANT_COLOR = "#94a3b8";

// ─────────────────────────────────────────────
// KEY MILESTONE EVENTS (Exact from Streamlit)
// ─────────────────────────────────────────────
export const MILESTONE_EVENTS = [
  {
    name: "First MOU Signing",
    start: new Date("2023-12-01"),
    end: new Date("2024-03-31"),
    color: "#213C51",
    icon: "",
    duration: "4 months",
    description: "Initial MOU negotiation & signing process"
  },
  {
    name: "Incentivization Permission",
    start: new Date("2025-03-01"),
    end: new Date("2025-05-31"),
    color: "#213C51",
    icon: "",
    duration: "3 months",
    description: "Approval for incentivization scheme"
  },
  {
    name: "MOU Revision & Extension",
    start: new Date("2026-01-01"),
    end: new Date("2026-05-31"),
    color: "#213C51",
    icon: "",
    duration: "5 months",
    description: "MOU revision and extension approval"
  }
];

export function hexToRgba(hex, alpha = 0.2) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
