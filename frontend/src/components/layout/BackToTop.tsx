import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Tooltip } from "@heroui/react";
import { useLocation } from "react-router-dom";
import { buttonVariants } from "../ui/button";
import { cn } from "../../lib/utils";

export function BackToTop() {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 600);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible ? (
        <Tooltip content="Back to top" placement="left">
          <motion.a
            aria-label="Back to top"
            className={cn(
              buttonVariants({ size: "icon" }),
              "fixed bottom-5 right-5 z-40 shadow-lg sm:bottom-7 sm:right-7",
            )}
            href={location.pathname === "/" ? "#home" : "/"}
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
          >
            <ArrowUp className="h-4 w-4" />
          </motion.a>
        </Tooltip>
      ) : null}
    </AnimatePresence>
  );
}
