
import { useState } from "react";
import type { MouseEvent } from "react";

const PandaMascot = () => {
  const [eyes, setEyes] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setEyes({
      x: Math.max(-4, Math.min(4, x * 12)),
      y: Math.max(-4, Math.min(4, y * 10)),
    });
  };

  const handleMouseLeave = () => {
    setEyes({ x: 0, y: 0 });
  };

  return (
    <div
      className="w-48 mx-auto mb-6"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <svg
        viewBox="0 0 220 190"
        className="w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ears */}
        <circle cx="48" cy="48" r="32" fill="#222" />
        <circle cx="172" cy="48" r="32" fill="#222" />

        {/* Face */}
        <ellipse cx="110" cy="100" rx="78" ry="75" fill="#fff" />

        {/* Eye patches */}
        <ellipse
          cx="78"
          cy="87"
          rx="20"
          ry="27"
          fill="#222"
          transform="rotate(20 78 87)"
        />
        <ellipse
          cx="142"
          cy="87"
          rx="20"
          ry="27"
          fill="#222"
          transform="rotate(-20 142 87)"
        />

        {/* Moving eyeballs */}
        <g transform={`translate(${eyes.x} ${eyes.y})`}>
          <circle cx="78" cy="87" r="10" fill="white" />
          <circle cx="142" cy="87" r="10" fill="white" />

          {/* Pupils */}
          <circle cx="78" cy="87" r="5" fill="#111" />
          <circle cx="142" cy="87" r="5" fill="#111" />

          {/* Eye highlights */}
          <circle cx="80" cy="84" r="2" fill="white" />
          <circle cx="144" cy="84" r="2" fill="white" />
        </g>

        {/* Nose */}
        <ellipse cx="110" cy="119" rx="9" ry="6" fill="#222" />

        {/* Mouth */}
        <path
          d="M110 125 Q99 139 91 130 M110 125 Q121 139 129 130"
          stroke="#222"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Cheeks */}
        <circle cx="55" cy="118" r="9" fill="#ffb6b6" opacity="0.5" />
        <circle cx="165" cy="118" r="9" fill="#ffb6b6" opacity="0.5" />
      </svg>
    </div>
  );
};

export default PandaMascot;
