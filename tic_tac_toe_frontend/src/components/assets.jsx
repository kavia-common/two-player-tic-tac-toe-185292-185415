import React from "react";

/**
 * assets.jsx
 * Lightweight presentational SVG glyph components for Tic Tac Toe.
 * - <X />: renders a stylized X mark
 * - <O />: renders a stylized O mark
 *
 * Props for both:
 * - size: number | string (default 48). If number, treated as pixels. You may pass values like "2rem", "48px", etc.
 * - className: optional additional class names for external styling hooks.
 * - color: optional stroke color override. Defaults:
 *     X -> primary (#3b82f6)
 *     O -> success (#06b6d4)
 *
 * Accessibility:
 * - role="img"
 * - aria-label describing the glyph
 *
 * No external dependencies.
 */

// Utility to normalize size prop into a string with units
const normalizeSize = (size) => {
  if (typeof size === "number") return `${size}px`;
  if (typeof size === "string") return size;
  return "48px";
};

 // PUBLIC_INTERFACE
export function AssetX({ size = 48, className = "", color }) {
  /**
   * Renders a stylized "X" using two diagonal lines.
   * Defaults to theme primary color (#3b82f6) if color not provided.
   */
  const stroke = color || "#3b82f6";
  const dim = normalizeSize(size);

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="X mark"
      className={className}
    >
      {/* Use rounded strokes for a modern, clean look */}
      <line
        x1="10"
        y1="10"
        x2="38"
        y2="38"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="38"
        y1="10"
        x2="10"
        y2="38"
        stroke={stroke}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// PUBLIC_INTERFACE
export function AssetO({ size = 48, className = "", color }) {
  /**
   * Renders a stylized "O" as a stroked circle.
   * Defaults to theme success color (#06b6d4) if color not provided.
   */
  const stroke = color || "#06b6d4";
  const dim = normalizeSize(size);

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="O mark"
      className={className}
    >
      <circle
        cx="24"
        cy="24"
        r="15"
        stroke={stroke}
        strokeWidth="6"
        fill="none"
      />
    </svg>
  );
}

const assets = { AssetX, AssetO };
export default assets;
