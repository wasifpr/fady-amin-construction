"use client";

import { useState, useCallback } from "react";
import { Preloader } from "./Preloader";
import { Hero } from "./Hero";

/**
 * Coordinates the opening photo-stack preloader curtain with the Hero's
 * staggered block-heading reveal animation.
 */
export function HomeHeroWithPreloader() {
  const [heroReady, setHeroReady] = useState(false);

  const handleComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handleComplete} />
      <Hero ready={heroReady} />
    </>
  );
}
