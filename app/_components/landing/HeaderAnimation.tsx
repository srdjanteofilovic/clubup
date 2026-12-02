"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

type HeaderAnimationProps = {
  children: React.ReactNode;
};

function HeaderAnimation({ children }: HeaderAnimationProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black px-8 py-3 md:py-3"
      animate={{
        y: hidden ? "-100%" : "0%",
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {children}
    </motion.header>
  );
}

export default HeaderAnimation;
