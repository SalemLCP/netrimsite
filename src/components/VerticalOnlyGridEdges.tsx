import { useEffect, useRef, useState } from "react";

interface VerticalOnlyGridEdgesProps {
  columns: number;
  className?: string;
}

interface AnimatedLine {
  id: string | number;
  position: number;
  progress: number;
  speed: number;
  color: string;
}

export function VerticalOnlyGridEdges({
  columns,
  className = "",
}: VerticalOnlyGridEdgesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animatedLines, setAnimatedLines] = useState<AnimatedLine[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const containerPadding = 100;
    let availableWidth = 0;
    let columnWidth = 0;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Get border color from CSS variable to match site borders exactly
      const borderColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--border")
        .trim();

      // Parse HSL values (format: "220 13% 92%")
      const hsl = borderColor.split(" ");
      const h = hsl[0] || "220";
      const s = hsl[1] || "13%";
      const l = hsl[2] || "92%";

      // Use exact same color as CSS borders with full opacity
      ctx.strokeStyle = `hsl(${h} ${s} ${l})`;
      ctx.lineWidth = 1;

      // Calculate column width based on container width
      availableWidth = canvas.width - containerPadding * 2;
      columnWidth = availableWidth / columns;

      // Draw ONLY first and last vertical lines (no horizontal lines)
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

      // Draw animated lines (only vertical since this grid has no horizontal lines)
      animatedLines.forEach((line) => {
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 4;
        ctx.shadowColor = line.color;

        // Only draw on the two edge lines (position 0 or 1)
        const x = line.position === 0 ? firstX : lastX;
        const lineLength = canvas.height * 0.15;

        // Calculate position with wrapping (extends beyond borders)
        const totalHeight = canvas.height;
        const startY = line.progress * (totalHeight + lineLength) - lineLength;
        const endY = startY + lineLength;

        // Draw line, handling wrap-around at borders
        ctx.beginPath();
        if (startY < 0) {
          // Line is partially off top, draw bottom part
          ctx.moveTo(x, 0);
          ctx.lineTo(x, endY);
          // Draw wrapped part at bottom
          ctx.moveTo(x, totalHeight + startY);
          ctx.lineTo(x, totalHeight);
        } else if (endY > totalHeight) {
          // Line is partially off bottom, draw top part
          ctx.moveTo(x, startY);
          ctx.lineTo(x, totalHeight);
          // Draw wrapped part at top
          ctx.moveTo(x, 0);
          ctx.lineTo(x, endY - totalHeight);
        } else {
          // Line is fully visible
          ctx.moveTo(x, startY);
          ctx.lineTo(x, endY);
        }
        ctx.stroke();

        ctx.shadowBlur = 0;
      });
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

    // Animation loop
    let animationFrame: number;
    const animate = () => {
      draw();
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", updateSize);
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [columns, animatedLines]);

  // Initialize one single light on edge lines
  useEffect(() => {
    const colors = [
      "rgba(59, 130, 246, 0.35)",
      "rgba(168, 85, 247, 0.35)",
      "rgba(236, 72, 153, 0.35)",
      "rgba(34, 211, 238, 0.35)",
    ];

    setAnimatedLines([
      {
        id: "single-light",
        position: Math.random() > 0.5 ? 0 : 1, // Start on left (0) or right (1) edge
        progress: Math.random(),
        speed: 0.0008 + Math.random() * 0.0004,
        color: colors[Math.floor(Math.random() * colors.length)],
      },
    ]);
  }, [columns]);

  // Update line progress and switch edge at end
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setAnimatedLines((prev) => {
        if (prev.length === 0) return prev;

        const line = prev[0];
        const rawProgress = line.progress + line.speed * 16;

        // When reaching end, switch to other edge
        if (rawProgress >= 1) {
          const colors = [
            "rgba(59, 130, 246, 0.35)",
            "rgba(168, 85, 247, 0.35)",
            "rgba(236, 72, 153, 0.35)",
            "rgba(34, 211, 238, 0.35)",
          ];

          return [
            {
              ...line,
              position: line.position === 0 ? 1 : 0, // Switch edge
              progress: 0,
              color: colors[Math.floor(Math.random() * colors.length)],
            },
          ];
        }

        return [
          {
            ...line,
            progress: rawProgress,
          },
        ];
      });
    }, 16);

    return () => clearInterval(updateInterval);
  }, []);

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
