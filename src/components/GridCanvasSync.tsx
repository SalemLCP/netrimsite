import { useEffect, useRef, useState } from "react";

interface AnimatedLine {
  id: string | number;
  isVertical: boolean;
  position: number;
  progress: number;
  speed: number;
  color: string;
}

interface GridCanvasSyncProps {
  columns: number;
  rows?: number;
  skipMiddleColumn?: boolean;
  edgesOnly?: boolean;
  className?: string;
  animate?: boolean;
}

/**
 * GridCanvasSync - Draws grid lines that perfectly match CSS Grid layout
 * Acts as the visual grid lines for GridLayout components
 */
export function GridCanvasSync({
  columns,
  rows,
  skipMiddleColumn = false,
  edgesOnly = false,
  className = "",
  animate = true,
}: GridCanvasSyncProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animatedLines, setAnimatedLines] = useState<AnimatedLine[]>([]);
  useEffect(() => {
    if (!animate) return;

    const line: AnimatedLine = {
      id: "single-light",
      isVertical: Math.random() > 0.5,
      position: Math.floor(Math.random() * columns),
      progress: Math.random(),
      speed: 0.0003 + Math.random() * 0.0002,
      color: [
        "rgba(59, 130, 246, 0.35)",
        "rgba(168, 85, 247, 0.35)",
        "rgba(236, 72, 153, 0.35)",
        "rgba(34, 211, 238, 0.35)",
      ][Math.floor(Math.random() * 4)],
    };

    setAnimatedLines([line]);
  }, [columns, animate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let availableWidth = 0;
    let columnWidth = 0;
    let numHorizontalLines = 0;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Get border color
      const borderColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--border")
        .trim();
      const hsl = borderColor.split(" ");
      const h = hsl[0] || "220";
      const s = hsl[1] || "13%";
      const l = hsl[2] || "92%";

      ctx.strokeStyle = `hsl(${h} ${s} ${l})`;
      ctx.lineWidth = 1;

      // Get grid unit from CSS
      const gridUnit =
        parseFloat(
          getComputedStyle(document.documentElement)
            .getPropertyValue("--grid-unit")
            .trim()
        ) || 50;
      const containerPadding = gridUnit * 2; // 100px by default

      // Calculate dimensions
      availableWidth = canvas.width - containerPadding * 2;
      columnWidth = availableWidth / columns;

      const middleIndex = skipMiddleColumn ? columns / 2 : -1;

      // Draw vertical lines
      if (edgesOnly) {
        // Only first and last
        const firstX = containerPadding;
        ctx.beginPath();
        ctx.moveTo(firstX, 0);
        ctx.lineTo(firstX, canvas.height);
        ctx.stroke();

        const lastX = containerPadding + columns * columnWidth;
        ctx.beginPath();
        ctx.moveTo(lastX, 0);
        ctx.lineTo(lastX, canvas.height);
        ctx.stroke();
      } else {
        // All vertical lines
        for (let i = 0; i <= columns; i++) {
          if (i === middleIndex) continue;
          const x = containerPadding + i * columnWidth;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
      }

      // Draw horizontal lines (if rows specified)
      if (rows && !edgesOnly) {
        numHorizontalLines = rows;
        const rowHeight = canvas.height / rows;
        for (let i = 0; i <= numHorizontalLines; i++) {
          const y = i * rowHeight;
          ctx.beginPath();
          ctx.moveTo(containerPadding, y);
          ctx.lineTo(containerPadding + availableWidth, y);
          ctx.stroke();
        }
      }

      // Draw animated line
      if (animate && animatedLines.length > 0) {
        const line = animatedLines[0];

        ctx.strokeStyle = line.color;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 4;
        ctx.shadowColor = line.color;

        if (line.isVertical) {
          if (line.position === middleIndex) return;
          const x = containerPadding + line.position * columnWidth;
          const lineLength = 100;
          const totalHeight = canvas.height;
          const startY =
            line.progress * (totalHeight + lineLength) - lineLength;

          ctx.beginPath();
          if (startY < 0) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, startY + lineLength);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, totalHeight + startY);
            ctx.lineTo(x, totalHeight);
          } else if (startY + lineLength > totalHeight) {
            ctx.moveTo(x, startY);
            ctx.lineTo(x, totalHeight);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, startY + lineLength - totalHeight);
          } else {
            ctx.moveTo(x, startY);
            ctx.lineTo(x, startY + lineLength);
          }
          ctx.stroke();
        } else {
          const y = line.progress * canvas.height;
          const lineLength = 100;
          const startX = containerPadding;
          const endX = containerPadding + availableWidth;

          ctx.beginPath();
          ctx.moveTo(
            startX + (endX - startX) * line.progress - lineLength / 2,
            y
          );
          ctx.lineTo(
            startX + (endX - startX) * line.progress + lineLength / 2,
            y
          );
          ctx.stroke();
        }

        ctx.shadowBlur = 0;
      }
    };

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

    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Animation loop
    let animationFrame: number;
    if (animate) {
      const updateInterval = setInterval(() => {
        setAnimatedLines((prev) => {
          if (prev.length === 0) return prev;
          const line = prev[0];
          const rawProgress = line.progress + line.speed * 16;

          if (rawProgress >= 1) {
            return [
              {
                ...line,
                isVertical: !line.isVertical,
                position: line.isVertical
                  ? Math.floor(Math.random() * (rows || 10))
                  : Math.floor(Math.random() * columns),
                progress: 0,
                color: [
                  "rgba(59, 130, 246, 0.35)",
                  "rgba(168, 85, 247, 0.35)",
                  "rgba(236, 72, 153, 0.35)",
                  "rgba(34, 211, 238, 0.35)",
                ][Math.floor(Math.random() * 4)],
              },
            ];
          }

          return [{ ...line, progress: rawProgress }];
        });
      }, 16);

      const drawLoop = () => {
        draw();
        animationFrame = requestAnimationFrame(drawLoop);
      };
      drawLoop();

      return () => {
        clearInterval(updateInterval);
        cancelAnimationFrame(animationFrame);
        window.removeEventListener("resize", updateSize);
        observer.disconnect();
      };
    }

    return () => {
      window.removeEventListener("resize", updateSize);
      observer.disconnect();
    };
  }, [columns, rows, skipMiddleColumn, edgesOnly, animate, animatedLines]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
