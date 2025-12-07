import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  // Scroll to top automatiquement lors du changement de page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <Button
            onClick={scrollToTop}
            size="icon"
            className="rounded-full w-12 h-12 transition-all"
            style={{
              boxShadow:
                "0 15px 60px -15px rgba(0, 0, 0, 0.05), 0 8px 30px -10px rgba(0, 0, 0, 0.03), 0 3px 12px -5px rgba(0, 0, 0, 0.02)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 20px 70px -15px rgba(0, 0, 0, 0.08), 0 12px 40px -12px rgba(0, 0, 0, 0.05), 0 5px 15px -7px rgba(0, 0, 0, 0.03)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 15px 60px -15px rgba(0, 0, 0, 0.05), 0 8px 30px -10px rgba(0, 0, 0, 0.03), 0 3px 12px -5px rgba(0, 0, 0, 0.02)")
            }
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
