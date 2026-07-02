import React from "react";
import { Loader2 } from "lucide-react";

export function LoadingOverlay({ show }) {
  if (!show) return null;

  return (
    <div className="spinner-overlay">
      <Loader2 className="spinner" size={48} />
      <span>Simulando Mundial 2026</span>
    </div>
  );
}
