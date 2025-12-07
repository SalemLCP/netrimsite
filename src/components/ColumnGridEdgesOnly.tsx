import { useEffect, useRef } from "react";

interface ColumnGridEdgesOnlyProps {
  columns: number;
  className?: string;
}

export function ColumnGridEdgesOnly({
  columns,
  className = "",
}: ColumnGridEdgesOnlyProps) {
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

      // Calculate column width based on container width
      const containerPadding = 100;
      const availableWidth = canvas.width - containerPadding * 2;
      const columnWidth = availableWidth / columns;

      // Draw ONLY first and last vertical lines
      // First line (left edge)
      const firstX = containerPadding;
      ctx.beginPath();
      ctx.moveTo(firstX, 0);
      ctx.lineTo(firstX, canvas.height);
      ctx.stroke();

      // Last line (right edge)
      const lastX = containerPadding + columns * columnWidth;
      ctx.beginPath();
      ctx.moveTo(lastX, 0);
      ctx.lineTo(lastX, canvas.height);
      ctx.stroke();

      // Draw horizontal lines with SAME spacing as column width (to create perfect squares)
      const numHorizontalLines = Math.ceil(canvas.height / columnWidth);
      for (let i = 0; i <= numHorizontalLines; i++) {
        const y = i * columnWidth;
        ctx.beginPath();
        ctx.moveTo(containerPadding, y);
        ctx.lineTo(canvas.width - containerPadding, y);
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
  }, [columns]);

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
