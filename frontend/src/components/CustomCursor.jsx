import { useEffect, useState } from "react";

/**
 * Minimal glowing custom cursor for pointer devices.
 * Hidden on touch devices.
 */
const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setVisible(true);

    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e) => {
      if (e.target.closest("a, button, [data-cursor-hover]")) {
        setHovering(true);
      }
    };
    const out = (e) => {
      if (e.target.closest("a, button, [data-cursor-hover]")) {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        transform: `translate(${pos.x - (hovering ? 24 : 6)}px, ${pos.y - (hovering ? 24 : 6)}px)`,
      }}
      aria-hidden="true"
      data-testid="custom-cursor"
    >
      <div
        className={`rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition-[width,height,opacity] duration-200 ${
          hovering ? "h-12 w-12 opacity-70" : "h-3 w-3 opacity-90"
        }`}
      />
    </div>
  );
};

export default CustomCursor;
