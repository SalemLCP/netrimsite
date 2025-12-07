import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { BorderBeam } from "./BorderBeam";

interface FeatureData {
  id: number;
  title: string;
  content: string;
  image?: string;
  video?: string;
  visual?: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
}

interface FeatureCardProps {
  data: FeatureData[];
  collapseDelay?: number;
  ltr?: boolean;
  linePosition?: "left" | "right" | "top" | "bottom";
}

export function FeatureCard({
  data,
  collapseDelay = 5000,
  ltr = false,
  linePosition = "left",
}: FeatureCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLUListElement>(null);

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cards = carouselRef.current.querySelectorAll(".card_code");
      const card = cards[index] as HTMLElement;

      if (card) {
        const cardRect = card.getBoundingClientRect();
        const carouselRect = carouselRef.current.getBoundingClientRect();
        const offset =
          cardRect.left -
          carouselRect.left -
          (carouselRect.width - cardRect.width) / 2;

        carouselRef.current.scrollTo({
          left: carouselRef.current.scrollLeft + offset,
          behavior: "smooth",
        });
      }
    }
  };

  // Auto-scroll effect
  useEffect(() => {
    const autoScrollTimer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % data.length);
    }, collapseDelay);

    return () => clearInterval(autoScrollTimer);
  }, [data.length, collapseDelay]);

  // Scroll to current index
  useEffect(() => {
    scrollToIndex(currentIndex);
  }, [currentIndex]);

  return (
    <div className="mx-auto max-w-full">
      <div className="mx-auto my-12 grid h-full items-center gap-10 lg:grid-cols-2">
        {/* Desktop view - Text items with progress bar */}
        <div
          className={cn(
            "order-1 hidden lg:order-none lg:flex",
            ltr ? "lg:order-2 lg:justify-end" : "justify-start"
          )}
        >
          <div>
            {data.map((item, index) => (
              <div
                key={item.id}
                className="relative flex items-center mb-8 last:mb-0 cursor-pointer group"
                onClick={() => setCurrentIndex(index)}
              >
                {/* Vertical progress bar */}
                {(linePosition === "left" || linePosition === "right") && (
                  <div
                    className={cn(
                      "absolute inset-y-0 h-full w-0.5 overflow-hidden bg-border",
                      linePosition === "right"
                        ? "left-auto right-0"
                        : "left-0 right-auto"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute left-0 top-0 w-full origin-top bg-primary transition-all ease-linear",
                        currentIndex === index ? "h-full" : "h-0"
                      )}
                      style={{
                        transitionDuration:
                          currentIndex === index ? `${collapseDelay}ms` : "0s",
                      }}
                    />
                  </div>
                )}

                {/* Horizontal progress bar */}
                {(linePosition === "top" || linePosition === "bottom") && (
                  <div
                    className={cn(
                      "absolute inset-x-0 h-0.5 w-full overflow-hidden bg-border",
                      linePosition === "bottom" ? "bottom-0" : "top-0"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute left-0 h-full origin-left bg-primary transition-all ease-linear",
                        linePosition === "bottom" ? "bottom-0" : "top-0",
                        currentIndex === index ? "w-full" : "w-0"
                      )}
                      style={{
                        transitionDuration:
                          currentIndex === index ? `${collapseDelay}ms` : "0s",
                      }}
                    />
                  </div>
                )}

                <div className="mx-2 flex size-12 shrink-0 items-center justify-center sm:mx-6">
                  <item.icon
                    className={cn(
                      "size-6 transition-colors",
                      currentIndex === index
                        ? "text-primary"
                        : "text-muted-foreground group-hover:text-primary"
                    )}
                  />
                </div>
                <div className="space-y-2">
                  <h3
                    className={cn(
                      "text-lg lg:text-2xl font-bold transition-colors",
                      currentIndex === index
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    )}
                  >
                    {item.title}
                  </h3>
                  <div className="text-[16px] w-96 text-muted-foreground">
                    {item.content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image/Video display */}
        <div
          className={cn(
            "h-[350px] min-h-[200px] w-auto relative overflow-hidden",
            ltr && "lg:order-1"
          )}
        >
          <BorderBeam
            size={250}
            duration={15}
            borderWidth={2}
            colorFrom="#22d3ee"
            colorTo="#22d3ee"
          />
          {data[currentIndex]?.visual ? (
            data[currentIndex].visual
          ) : data[currentIndex]?.image ? (
            <img
              src={data[currentIndex].image}
              alt="feature"
              className="aspect-auto size-full object-cover object-left-top shadow-lg"
            />
          ) : data[currentIndex]?.video ? (
            <video
              preload="auto"
              src={data[currentIndex].video}
              className="aspect-auto size-full object-cover shadow-lg"
              autoPlay
              loop
              muted
            />
          ) : (
            <div className="aspect-auto size-full" />
          )}
        </div>

        {/* Mobile progress bar */}
        <div className="relative md:hidden pb-0.5 [-webkit-mask-image:linear-gradient(90deg,transparent,black_20%,white_80%,transparent)] [mask-image:linear-gradient(90deg,transparent,black_20%,white_80%,transparent)] -mb-8">
          {data.map((_, index) => (
            <div
              key={index}
              className="absolute inset-x-0 h-0.5 w-full overflow-hidden bg-border top-0"
            >
              <div
                className={cn(
                  "absolute left-0 top-0 h-full origin-left bg-primary transition-all ease-linear",
                  currentIndex === index ? "w-full" : "w-0"
                )}
                style={{
                  transitionDuration:
                    currentIndex === index ? `${collapseDelay}ms` : "0s",
                }}
              />
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <ul
          ref={carouselRef}
          className="relative flex h-full snap-x snap-mandatory flex-nowrap overflow-x-auto [-ms-overflow-style:none] [-webkit-mask-image:linear-gradient(90deg,transparent,black_20%,white_80%,transparent)] [mask-image:linear-gradient(90deg,transparent,black_20%,white_80%,transparent)] lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {data.map((item, index) => (
            <li
              key={item.id}
              className="card_code relative mr-8 grid h-full max-w-full pl-2 shrink-0 items-start justify-center last:mr-0 transition-all duration-300"
              onClick={() => setCurrentIndex(index)}
              style={{ scrollSnapAlign: "center" }}
            >
              <h2 className="text-xl font-bold">{item.title}</h2>
              <p className="mx-0 max-w-sm text-balance text-sm text-muted-foreground">
                {item.content}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
