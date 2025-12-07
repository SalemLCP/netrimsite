import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface GridSystemProps {
  children: ReactNode;
  guideWidth?: number;
  unstable_useContainer?: boolean;
  className?: string;
}

interface GridProps {
  children: ReactNode;
  columns: number | { sm?: number; md?: number; lg?: number };
  rows?: number | { sm?: number; md?: number; lg?: number };
  className?: string;
}

interface GridCellProps {
  children: ReactNode;
  column?:
    | string
    | number
    | { sm?: string | number; md?: string | number; lg?: string | number };
  row?:
    | string
    | number
    | { sm?: string | number; md?: string | number; lg?: string | number };
  solid?: boolean;
  className?: string;
}

/**
 * GridSystem - Wrapper that provides the guide lines (like Vercel's Grid.System)
 */
export function GridSystem({
  children,
  guideWidth = 1,
  unstable_useContainer = false,
  className = "",
}: GridSystemProps) {
  return (
    <div
      className={cn("relative", className)}
      style={
        {
          "--guide-width": `${guideWidth}px`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

/**
 * Grid - Main grid container (like Vercel's Grid)
 */
export function Grid({ children, columns, rows, className = "" }: GridProps) {
  const getGridTemplateColumns = () => {
    if (typeof columns === "number") {
      return `repeat(${columns}, 1fr)`;
    }
    // Responsive columns - handled by Tailwind classes
    return undefined;
  };

  const getGridTemplateRows = () => {
    if (typeof rows === "number") {
      return `repeat(${rows}, 1fr)`;
    }
    return undefined;
  };

  const getResponsiveClasses = () => {
    if (typeof columns === "object") {
      const classes = [];
      if (columns.sm) classes.push(`grid-cols-${columns.sm}`);
      if (columns.md) classes.push(`md:grid-cols-${columns.md}`);
      if (columns.lg) classes.push(`lg:grid-cols-${columns.lg}`);
      return classes.join(" ");
    }
    return "";
  };

  const style: CSSProperties = {
    display: "grid",
    gridTemplateColumns: getGridTemplateColumns(),
    gridTemplateRows: getGridTemplateRows(),
    gap: 0,
  };

  return (
    <div
      className={cn(
        "relative border border-border",
        getResponsiveClasses(),
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

/**
 * GridCell - Individual cell in the grid (like Vercel's Grid.Cell)
 */
export function GridCell({
  children,
  column,
  row,
  solid = false,
  className = "",
}: GridCellProps) {
  const getGridColumn = () => {
    if (!column) return undefined;
    if (typeof column === "string" || typeof column === "number") {
      return column;
    }
    // Responsive handled by classes
    return undefined;
  };

  const getGridRow = () => {
    if (!row) return undefined;
    if (typeof row === "string" || typeof row === "number") {
      return row;
    }
    return undefined;
  };

  const style: CSSProperties = {
    gridColumn: getGridColumn(),
    gridRow: getGridRow(),
    position: "relative",
  };

  // Détecter si c'est la dernière colonne (se termine à 13 pour une grille 12 colonnes)
  const isLastColumn = typeof column === "string" && column.includes("/13");

  return (
    <div
      className={cn(
        "relative border-r border-b border-border",
        isLastColumn && "border-r-0",
        solid && "bg-card",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}

// Export as compound component
GridSystem.Grid = Grid;
GridSystem.Cell = GridCell;

export const VercelGrid = {
  System: GridSystem,
  Grid: Grid,
  Cell: GridCell,
};
