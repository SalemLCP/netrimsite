import { useEffect, useRef } from "react";

interface FixedColumnGridEdgesOnlyProps {
  columns: number;
  cellSize: number;
  rows: number;
  className?: string;
}

export function FixedColumnGridEdgesOnly({
  columns,
  cellSize,
  rows,
  className = "",
}: FixedColumnGridEdgesOnlyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Get border color from CSS variable to match site borders exactly
      const borderColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--border")
        .trim();

      // Parse HSL values (format: "220 13% 91%")
      const hsl = borderColor.split(" ");
      const h = hsl[0] || "220";
      const s = hsl[1] || "13%";
      const l = hsl[2] || "91%";

      // Use exact same color as CSS borders with full opacity
      ctx.strokeStyle = `hsl(${h} ${s} ${l})`;
      ctx.lineWidth = 1;

      // Calculate total grid width and center it
      const totalGridWidth = columns * cellSize;
      const offsetX = (canvas.width - totalGridWidth) / 2;

      // Calculate vertical centering for limited rows
      const totalGridHeight = rows * cellSize;
      const offsetY = (canvas.height - totalGridHeight) / 2;

      // Draw ONLY first and last vertical lines (left and right edges)
      // First vertical line (left edge)
      const firstX = offsetX;
      ctx.beginPath();
      ctx.moveTo(firstX, offsetY);
      ctx.lineTo(firstX, offsetY + totalGridHeight);
      ctx.stroke();

      // Last vertical line (right edge)
      const lastX = offsetX + totalGridWidth;
      ctx.beginPath();
      ctx.moveTo(lastX, offsetY);
      ctx.lineTo(lastX, offsetY + totalGridHeight);
      ctx.stroke();

      // No horizontal lines
    };

    // Set canvas size
    const updateSize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
      draw();
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    // Watch for theme changes
    const observer = new MutationObserver(() => {
      draw();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.removeEventListener("resize", updateSize);
      observer.disconnect();
    };
  }, [columns, cellSize, rows]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          background: "transparent",
          willChange: "auto",
          transform: "translateZ(0)",
        }}
      />
    </div>
  );
}
