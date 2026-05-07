"use client";

import type { ReactNode } from "react";

type ShineBorderProps = {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
  duration?: number;
  gradient?: "demo" | "forge";
  glow?: "soft" | "strong";
};

export function ShineBorder({
  children,
  className = "",
  borderWidth = 2,
  duration = 4,
  gradient = "demo",
  glow = "strong",
}: ShineBorderProps) {
  return (
    <div
      className={`shine-border ${glow === "strong" ? "shine-border-strong" : ""} ${className}`}
      style={{
        padding: borderWidth,
        "--shine-duration": `${duration}s`,
      } as React.CSSProperties}
    >
      <div className="shine-border-layer">
        <div className={`shine-border-spin ${gradient === "forge" ? "shine-border-spin-forge" : ""}`} />
      </div>
      <div className="shine-border-inner">{children}</div>
    </div>
  );
}
