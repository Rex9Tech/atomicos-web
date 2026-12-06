// src/modules/landing/components/NeuralBackdrop.tsx

import React from "react";

interface INeuralNode {
  cx: number;
  cy: number;
  r: number;
  delay: string;
}

const NEURAL_NODES: INeuralNode[] = [
  { cx: 140, cy: 130, r: 4, delay: "0s" },
  { cx: 310, cy: 84, r: 5, delay: "0.7s" },
  { cx: 245, cy: 258, r: 3.5, delay: "1.4s" },
  { cx: 430, cy: 190, r: 4.5, delay: "0.3s" },
  { cx: 1020, cy: 118, r: 4.5, delay: "0.5s" },
  { cx: 1190, cy: 195, r: 6, delay: "1.1s" },
  { cx: 1345, cy: 105, r: 4, delay: "1.9s" },
  { cx: 1275, cy: 335, r: 5, delay: "0.9s" },
  { cx: 1085, cy: 295, r: 3.5, delay: "1.6s" },
  { cx: 185, cy: 465, r: 4, delay: "1.2s" },
  { cx: 1310, cy: 525, r: 4, delay: "0.4s" },
];

/**
 * Atmospheric SVG neural pathways and firing synaptic pulses behind the landing
 * canvas, echoing the AtomicOS sculpted brain/neuron emblem.
 */
export const NeuralBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden h-230 select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full text-primary opacity-35"
        fill="none"
      >
        <defs>
          <radialGradient id="al-synapse-fade" cx="50%" cy="32%" r="68%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="65%" stopColor="currentColor" stopOpacity="0.32" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g stroke="url(#al-synapse-fade)" strokeLinecap="round">
          {/* Left hemisphere synaptic traces */}
          <path
            d="M 48 165 L 140 130 L 310 84 L 430 190 L 560 155"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
          <path
            d="M 140 130 L 245 258 L 430 190"
            strokeWidth="1.1"
            strokeOpacity="0.22"
          />
          <path
            d="M 85 375 L 185 465 L 330 415"
            strokeWidth="1.1"
            strokeOpacity="0.2"
          />

          {/* Right hemisphere synaptic traces */}
          <path
            d="M 870 155 L 1020 118 L 1190 195 L 1345 105 L 1425 140"
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
          <path
            d="M 1020 118 L 1085 295 L 1275 335 L 1190 195"
            strokeWidth="1.2"
            strokeOpacity="0.26"
          />
          <path
            d="M 1185 470 L 1310 525 L 1410 455"
            strokeWidth="1.1"
            strokeOpacity="0.2"
          />

          {/* Animated electric firing impulses */}
          <path
            d="M 48 165 L 140 130 L 310 84 L 430 190 L 560 155"
            className="al-synapse-path"
            strokeWidth="2"
            strokeOpacity="0.72"
          />
          <path
            d="M 870 155 L 1020 118 L 1190 195 L 1345 105 L 1425 140"
            className="al-synapse-path"
            strokeWidth="2.1"
            strokeOpacity="0.78"
          />
          <path
            d="M 1020 118 L 1085 295 L 1275 335 L 1190 195"
            className="al-synapse-path-slow"
            strokeWidth="1.8"
            strokeOpacity="0.65"
          />
          <path
            d="M 140 130 L 245 258 L 430 190"
            className="al-synapse-path-slow"
            strokeWidth="1.6"
            strokeOpacity="0.55"
          />
        </g>

        {/* Illuminated neuron junctions */}
        {NEURAL_NODES.map((node) => (
          <g key={`${node.cx}-${node.cy}`}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 2.6}
              fill="currentColor"
              fillOpacity="0.14"
              className="al-neural-node"
              style={{ animationDelay: node.delay }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="currentColor"
              fillOpacity="0.88"
              className="al-neural-node"
              style={{ animationDelay: node.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default NeuralBackdrop;
