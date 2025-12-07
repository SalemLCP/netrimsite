import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.classList.contains("dark");

      // Grid color based on theme - matches border colors
      const baseColor = isDark ? "51, 65, 85" : "228, 228, 233"; // hsl(220, 13%, 93%) ≈ rgb(228, 228, 233)

      // Grid size matches CSS --grid-unit (50px)
      const gridSize = 50;
      const padding = gridSize * 2; // 100px - same as container-grid padding
      const opacity = isDark ? 0.3 : 0.5;

      // Calculate content width (viewport minus padding on both sides)
      const contentWidth = canvas.width - padding * 2;

      // Calculate how many full grid cells fit in content area
      const gridCells = Math.floor(contentWidth / gridSize);

      // Calculate actual grid width (multiple of 50px)
      const gridWidth = gridCells * gridSize;

      // Center the grid: start offset ensures equal margins on both sides
      // This is where the CONTENT starts (after the left margin)
      const contentStartX = (canvas.width - gridWidth) / 2;

      // Draw grid starting 2 cells BEFORE content (to show the margin area)
      const gridStartX = contentStartX - padding;

      ctx.strokeStyle = `rgba(${baseColor}, ${opacity})`;
      ctx.lineWidth = 1;

      // Draw vertical lines - cover entire viewport width, starting after navbar
      const navbarHeight = 64;
      const startX = 0;
      const numLines = Math.ceil(canvas.width / gridSize) + 1;

      for (let i = 0; i < numLines; i++) {
        const x = startX + i * gridSize;
        ctx.beginPath();
        ctx.moveTo(x, navbarHeight);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw horizontal lines - full width, starting immediately after navbar
      const firstLineY = navbarHeight;
      const numHLines = Math.ceil((canvas.height - firstLineY) / gridSize) + 1;

      for (let i = 0; i < numHLines; i++) {
        const y = firstLineY + i * gridSize;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    // Set canvas size
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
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
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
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
