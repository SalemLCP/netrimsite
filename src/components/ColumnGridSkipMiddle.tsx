import { useEffect, useRef, useState } from "react";

interface ColumnGridSkipMiddleProps {
  columns: number;
  className?: string;
}

interface AnimatedLine {
  id: string | number;
  isVertical: boolean;
  position: number;
  progress: number;
  speed: number;
  color: string;
}

export function ColumnGridSkipMiddle({
  columns,
  className = "",
}: ColumnGridSkipMiddleProps) {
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
    let numHorizontalLines = 0;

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
      const l = hsl[2] || "92%";

      // Use exact same color as CSS borders with full opacity
      ctx.strokeStyle = `hsl(${h} ${s} ${l})`;
      ctx.lineWidth = 1;

      // Calculate column width based on container width
      availableWidth = canvas.width - containerPadding * 2;
      columnWidth = availableWidth / columns;

      // Calculate middle line index
      const middleIndex = columns / 2;

      // Draw vertical lines for each column, SKIP the middle line
      for (let i = 0; i <= columns; i++) {
        if (i === middleIndex) continue; // Skip middle line

        const x = containerPadding + i * columnWidth;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw horizontal lines with SAME spacing as column width (to create perfect squares)
      numHorizontalLines = Math.ceil(canvas.height / columnWidth);
      for (let i = 0; i <= numHorizontalLines; i++) {
        const y = i * columnWidth;
        ctx.beginPath();
        ctx.moveTo(containerPadding, y);
        ctx.lineTo(canvas.width - containerPadding, y);
        ctx.stroke();
      }

      // Draw animated lines
      animatedLines.forEach((line) => {
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 4;
        ctx.shadowColor = line.color;

        if (line.isVertical) {
          const x = containerPadding + line.position * columnWidth;
          const lineLength = canvas.height * 0.15;

          // Calculate position with wrapping (extends beyond borders)
          const totalHeight = canvas.height;
          const startY =
            line.progress * (totalHeight + lineLength) - lineLength;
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
        } else {
          const y = line.position * columnWidth;
          const lineLength = availableWidth * 0.15;

          // Calculate position with wrapping (extends beyond borders)
          const totalWidth = availableWidth;
          const startX = line.progress * (totalWidth + lineLength) - lineLength;
          const endX = startX + lineLength;

          // Draw line, handling wrap-around at borders
          ctx.beginPath();
          if (startX < 0) {
            // Line is partially off left, draw right part
            ctx.moveTo(containerPadding, y);
            ctx.lineTo(containerPadding + endX, y);
            // Draw wrapped part at right
            ctx.moveTo(canvas.width - containerPadding + startX, y);
            ctx.lineTo(canvas.width - containerPadding, y);
          } else if (endX > totalWidth) {
            // Line is partially off right, draw left part
            ctx.moveTo(containerPadding + startX, y);
            ctx.lineTo(canvas.width - containerPadding, y);
            // Draw wrapped part at left
            ctx.moveTo(containerPadding, y);
            ctx.lineTo(containerPadding + (endX - totalWidth), y);
          } else {
            // Line is fully visible
            ctx.moveTo(containerPadding + startX, y);
            ctx.lineTo(containerPadding + endX, y);
          }
          ctx.stroke();
        }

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

  // Initialize one single light that switches direction (avoid middle line)
  useEffect(() => {
    const colors = [
      "rgba(59, 130, 246, 0.35)",
      "rgba(168, 85, 247, 0.35)",
      "rgba(236, 72, 153, 0.35)",
      "rgba(34, 211, 238, 0.35)",
    ];

    const middleIndex = columns / 2;
    let initialPosition = Math.floor(Math.random() * (columns + 1));
    // Make sure we don't start on the middle line if vertical
    while (initialPosition === middleIndex) {
      initialPosition = Math.floor(Math.random() * (columns + 1));
    }

    setAnimatedLines([
      {
        id: "single-light",
        isVertical: Math.random() > 0.5,
        position: initialPosition,
        progress: Math.random(),
        speed: 0.0008 + Math.random() * 0.0004,
        color: colors[Math.floor(Math.random() * colors.length)],
      },
    ]);
  }, [columns]);

  // Update line progress and switch direction at end
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setAnimatedLines((prev) => {
        if (prev.length === 0) return prev;

        const line = prev[0];
        const rawProgress = line.progress + line.speed * 16;

        // When reaching end, switch direction and pick new position
        if (rawProgress >= 1) {
          const colors = [
            "rgba(59, 130, 246, 0.35)",
            "rgba(168, 85, 247, 0.35)",
            "rgba(236, 72, 153, 0.35)",
            "rgba(34, 211, 238, 0.35)",
          ];

          const middleIndex = columns / 2;
          let newPosition: number;

          if (line.isVertical) {
            // Was vertical, switch to horizontal (any row is fine)
            newPosition = Math.floor(Math.random() * 10);
          } else {
            // Was horizontal, switch to vertical (avoid middle line)
            do {
              newPosition = Math.floor(Math.random() * (columns + 1));
            } while (newPosition === middleIndex);
          }

          return [
            {
              ...line,
              isVertical: !line.isVertical,
              position: newPosition,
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
