import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface GridLayoutProps {
  children: ReactNode;
  columns: number;
  rows?: number | "auto";
  cellSize?: number; // Size in pixels for each cell
  gap?: number; // Gap between cells (default 0 for grid lines)
  className?: string;
}

/**
 * GridLayout - Aligns children perfectly with canvas grid lines
 * Each child occupies exact grid cells, with canvas grid lines acting as borders
 */
export function GridLayout({
  children,
  columns,
  rows = "auto",
  gap = 0,
  className = "",
}: GridLayoutProps) {
  const gridStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gridTemplateRows: rows === "auto" ? "auto" : `repeat(${rows}, 1fr)`,
    gap: `${gap}px`,
    position: "relative",
  };

  return (
    <div className={cn("relative", className)} style={gridStyle}>
      {children}
    </div>
  );
}

interface GridCellProps {
  children: ReactNode;
  column?: number; // Starting column (0-indexed)
  row?: number; // Starting row (0-indexed)
  columnSpan?: number; // How many columns to span
  rowSpan?: number; // How many rows to span
  className?: string;
}

/**
 * GridCell - A single cell or group of cells in the GridLayout
 * Positioned exactly within grid cells, no additional borders needed
 */
export function GridCell({
  children,
  column,
  row,
  columnSpan = 1,
  rowSpan = 1,
  className = "",
}: GridCellProps) {
  const cellStyle: CSSProperties = {
    gridColumn:
      column !== undefined
        ? `${column + 1} / span ${columnSpan}`
        : `span ${columnSpan}`,
    gridRow:
      row !== undefined ? `${row + 1} / span ${rowSpan}` : `span ${rowSpan}`,
  };

  return (
    <div className={cn("relative", className)} style={cellStyle}>
      {children}
    </div>
  );
}
