import { AnimatePresence, motion as Motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const variants = {
  initial: { opacity: 0, y: 24, filter: "blur(4px)" },
  enter: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -24, filter: "blur(4px)" },
};

const transition = {
  type: "spring",
  damping: 24,
  stiffness: 220,
  mass: 0.8,
};
export default function PageTransition({ children }) {
  const location = useLocation();
  console.log(location);
  // Check if the user prefers reduced motion
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Motion.main
        key={location.pathname}
        initial={prefersReduced ? false : "initial"}
        animate={prefersReduced ? false : "enter"}
        exit={prefersReduced ? { opacity: 0 } : "extit"}
        variants={variants}
        transition={transition}
        style={{ minHeight: "calc(100vh - 64px)", padding: "24px" }}
      >
        {children}
      </Motion.main>
    </AnimatePresence>
  );
}
