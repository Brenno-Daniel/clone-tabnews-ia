"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const logo = useRef(null);

  useEffect(() => {
    const el = logo.current;
    let x = 0, y = 0, dx = 2, dy = 2, frame;

    const changeColor = () => {
      el.style.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
    };

    const move = () => {
      const maxX = window.innerWidth - el.offsetWidth;
      const maxY = window.innerHeight - el.offsetHeight;
      x += dx;
      y += dy;
      if (x <= 0 || x >= maxX) { dx = -dx; x = Math.max(0, Math.min(x, maxX)); changeColor(); }
      if (y <= 0 || y >= maxY) { dy = -dy; y = Math.max(0, Math.min(y, maxY)); changeColor(); }
      el.style.transform = `translate(${x}px, ${y}px)`;
      frame = requestAnimationFrame(move);
    };

    changeColor();
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main style={{ position: "fixed", inset: 0, background: "#000", overflow: "hidden" }}>
      <h1 ref={logo} style={{ position: "absolute", margin: 0, fontFamily: "sans-serif", fontSize: "4rem" }}>
        TabNews
      </h1>
    </main>
  );
}
