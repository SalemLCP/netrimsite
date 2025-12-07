import type { ReactNode } from "react";
import { GridLayout } from "./GridLayout";
import { GridCanvasSync } from "./GridCanvasSync";

interface GridSectionProps {
  children: ReactNode;
  columns: number;
  rows?: number;
  cellSize?: number;
  gap?: number;
  skipMiddleColumn?: boolean;
  edgesOnly?: boolean;
  animate?: boolean;
  className?: string;
}

/**
 * GridSection - Complete grid system combining visual canvas grid with CSS Grid layout
 * Children should use GridCell components to position themselves in cells
 */
export function GridSection({
  children,
  columns,
  rows,
  gap = 0,
  skipMiddleColumn = false,
  edgesOnly = false,
  animate = true,
  className = "",
}: GridSectionProps) {
  return (
    <div className={`relative border-t border-b border-border ${className}`}>
      <GridCanvasSync
        columns={columns}
        rows={rows}
        skipMiddleColumn={skipMiddleColumn}
        edgesOnly={edgesOnly}
        animate={animate}
      />
      <GridLayout columns={columns} rows={rows} gap={gap}>
        {children}
      </GridLayout>
    </div>
  );
}
