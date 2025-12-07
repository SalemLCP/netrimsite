import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function GlobeSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame: number;

    // Globe settings - sized to fit perfectly without overflow
    const globeRadius = 360;
    const padding = 50; // Base padding from canvas edges
    const horizontalGap = 30; // Extra gap on left/right to prevent lines reaching edges
    let centerX = 0;
    let centerY = 0;
    const rotation = 20;

    const updateGlobePosition = () => {
      const dpr = window.devicePixelRatio || 1;
      centerX = canvas.width / dpr / 2;
      centerY = canvas.height / dpr + 150;
    };

    updateGlobePosition();

    // Animated globe lines
    const animatedGlobeLines: Array<{
      type: "lat" | "lon";
      value: number;
      progress: number;
      speed: number;
    }> = [];

    // Initialize animated lines on the globe
    const latitudes = [-60, -30, 0, 30, 60];
    const longitudes = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

    // Pick random lines to animate
    for (let i = 0; i < 8; i++) {
      const isLat = Math.random() > 0.5;
      animatedGlobeLines.push({
        type: isLat ? "lat" : "lon",
        value: isLat
          ? latitudes[Math.floor(Math.random() * latitudes.length)]
          : longitudes[Math.floor(Math.random() * longitudes.length)],
        progress: Math.random(),
        speed: 0.002 + Math.random() * 0.003,
      });
    }

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Clip to canvas bounds to prevent any overflow
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, canvas.width / dpr, canvas.height / dpr);
      ctx.clip();

      // Enable smoothing for better quality
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const isDark = document.documentElement.classList.contains("dark");

      // Update animated lines progress
      animatedGlobeLines.forEach((line) => {
        line.progress += line.speed;
        if (line.progress > 1) line.progress = 0;
      });

      // Draw static globe wireframe with animated blue lines only
      const baseColor = isDark
        ? "rgba(255, 255, 255, 0.15)"
        : "rgba(0, 0, 0, 0.1)";

      // Latitude lines - only draw visible top half
      for (let lat = -90; lat <= 90; lat += 30) {
        const animatedLine = animatedGlobeLines.find(
          (l) => l.type === "lat" && l.value === lat
        );

        ctx.beginPath();
        const points: Array<{ x: number; y: number; progress: number }> = [];

        for (let lon = -180; lon <= 180; lon += 2) {
          const theta = ((lon + rotation) * Math.PI) / 180;
          const phi = (lat * Math.PI) / 180;

          const x = centerX + globeRadius * Math.cos(phi) * Math.sin(theta);
          const y = centerY + globeRadius * Math.sin(phi);
          const z = globeRadius * Math.cos(phi) * Math.cos(theta);

          // Only add points that are visible (front side AND within canvas bounds with gap)
          const dpr = window.devicePixelRatio || 1;
          if (
            z > 0 &&
            y >= padding &&
            y <= canvas.height / dpr - padding &&
            x >= padding + horizontalGap &&
            x <= canvas.width / dpr - padding - horizontalGap
          ) {
            const segmentProgress = (lon + 180) / 360;
            points.push({ x, y, progress: segmentProgress });
          }
        }

        // Draw the line with animation
        points.forEach((point, i) => {
          if (i === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            if (animatedLine) {
              const dist = Math.abs(point.progress - animatedLine.progress);
              const isNear = dist < 0.15 || dist > 0.85;

              if (isNear) {
                const intensity = 1 - Math.min(dist, 1 - dist) / 0.15;
                ctx.strokeStyle = `rgba(59, 130, 246, ${intensity * 0.9})`;
                ctx.lineWidth = 2.5 + intensity * 1.5;
              } else {
                ctx.strokeStyle = baseColor;
                ctx.lineWidth = 1.5;
              }
              ctx.lineTo(point.x, point.y);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
        });

        if (!animatedLine) {
          ctx.strokeStyle = baseColor;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      // Longitude lines - only draw visible top half
      for (let lon = 0; lon < 360; lon += 30) {
        const animatedLine = animatedGlobeLines.find(
          (l) => l.type === "lon" && l.value === lon
        );

        ctx.beginPath();
        const points: Array<{ x: number; y: number; progress: number }> = [];

        for (let lat = -90; lat <= 90; lat += 2) {
          const theta = ((lon + rotation) * Math.PI) / 180;
          const phi = (lat * Math.PI) / 180;

          const x = centerX + globeRadius * Math.cos(phi) * Math.sin(theta);
          const y = centerY + globeRadius * Math.sin(phi);
          const z = globeRadius * Math.cos(phi) * Math.cos(theta);

          // Only add points that are visible (front side AND within canvas bounds with gap)
          const dpr = window.devicePixelRatio || 1;
          if (
            z > 0 &&
            y >= padding &&
            y <= canvas.height / dpr - padding &&
            x >= padding + horizontalGap &&
            x <= canvas.width / dpr - padding - horizontalGap
          ) {
            const segmentProgress = (lat + 90) / 180;
            points.push({ x, y, progress: segmentProgress });
          }
        }

        // Draw the line with animation
        points.forEach((point, i) => {
          if (i === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            if (animatedLine) {
              const dist = Math.abs(point.progress - animatedLine.progress);
              const isNear = dist < 0.2 || dist > 0.8;

              if (isNear) {
                const intensity = 1 - Math.min(dist, 1 - dist) / 0.2;
                const smoothIntensity =
                  intensity * intensity * (3 - 2 * intensity); // Smoothstep
                ctx.strokeStyle = `rgba(59, 130, 246, ${
                  smoothIntensity * 0.9
                })`;
                ctx.lineWidth = 2 + smoothIntensity * 2;
                ctx.shadowBlur = smoothIntensity * 15;
                ctx.shadowColor = "rgba(59, 130, 246, 0.6)";
              } else {
                ctx.strokeStyle = baseColor;
                ctx.lineWidth = 1.5;
                ctx.shadowBlur = 0;
              }
              ctx.lineTo(point.x, point.y);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
        });

        if (!animatedLine) {
          ctx.strokeStyle = baseColor;
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
      }

      ctx.restore();
      animationFrame = requestAnimationFrame(draw);
    };

    // Set canvas size
    const updateSize = () => {
      const container = canvas.parentElement;
      if (container) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = container.clientWidth * dpr;
        canvas.height = 500 * dpr;
        canvas.style.width = container.clientWidth + "px";
        canvas.style.height = "500px";
        if (ctx) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.scale(dpr, dpr);
        }
      }
      updateGlobePosition();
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
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="relative py-32 overflow-hidden bg-background">
      <div className="container-grid relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-2"
        >
          <h2 className="text-heading-48 mb-8 tracking-tight max-w-4xl mx-auto">
            Laissez-nous créer votre site et{" "}
            <span className="text-gradient">
              partagez-le avec le monde entier
            </span>
          </h2>
          <p className="text-copy-18 text-muted-foreground max-w-2xl mx-auto">
            Nous nous occupons de la technique, du design et des performances.
            Vous n'avez plus qu'à cliquer et publier.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto overflow-hidden"
          style={{ maxWidth: "800px" }}
        >
          <canvas
            ref={canvasRef}
            className="w-full"
            style={{
              height: "500px",
              transform: "translateZ(0)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
