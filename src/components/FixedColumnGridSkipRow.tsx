import { useEffect, useRef } from "react";

interface FixedColumnGridSkipRowProps {
  columns: number;
  cellSize: number;
  rows: number;
  skipRow: number;
  className?: string;
}

export function FixedColumnGridSkipRow({
  columns,
  cellSize,
  rows,
  skipRow,
  className = "",
}: FixedColumnGridSkipRowProps) {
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

      // Draw vertical lines for each column
      for (let i = 0; i <= columns; i++) {
        const x = offsetX + i * cellSize;
        ctx.beginPath();
        ctx.moveTo(x, offsetY);
        ctx.lineTo(x, offsetY + totalGridHeight);
        ctx.stroke();
      }

      // Draw horizontal lines (skip specified row)
      for (let i = 0; i <= rows; i++) {
        if (i === skipRow) continue; // Skip the specified row

        const y = offsetY + i * cellSize;
        ctx.beginPath();
        ctx.moveTo(offsetX, y);
        ctx.lineTo(offsetX + totalGridWidth, y);
        ctx.stroke();
      }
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
  }, [columns, cellSize, rows, skipRow]);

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
