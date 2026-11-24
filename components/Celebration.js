import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Celebration() {
  const [windowSize, setWindowSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Com movimento reduzido, windowSize continua null e nada é renderizado.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function updateSize() {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (finished || windowSize === null) {
    return null;
  }

  return (
    <Confetti
      width={windowSize.width}
      height={windowSize.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setFinished(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
