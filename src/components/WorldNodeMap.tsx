import React, {useState} from 'react';
import {GLOBAL_NODES, GlobalNode} from '../data/studioData';

// Compact dot-matrix continent blocks [x%, y%] for crisp cyber-brutalist world map
const MAP_DOTS: Array<[number, number]> = [
  // North America
  [12, 24], [16, 22], [20, 22], [24, 24], [28, 22], [32, 20],
  [14, 29], [18, 29], [22, 29], [26, 29], [30, 29],
  [16, 35], [20, 35], [24, 35], [28, 35],
  [18, 41], [22, 41], [26, 40],
  [21, 47], [24, 48],
  // South America
  [27, 56], [31, 56], [34, 58],
  [28, 62], [32, 62], [35, 64],
  [29, 68], [33, 69],
  [30, 75], [32, 81],
  // Europe
  [45, 24], [49, 24], [53, 24], [57, 23],
  [44, 30], [47, 31], [52, 33], [56, 31],
  [46, 37], [50, 37], [54, 37],
  // Africa
  [46, 45], [50, 45], [54, 45], [58, 46],
  [48, 52], [52, 52], [56, 52], [60, 53],
  [51, 59], [55, 59], [58, 60],
  [52, 66], [56, 67],
  [53, 73],
  // Asia
  [61, 24], [65, 23], [70, 23], [75, 24], [80, 25], [85, 26],
  [61, 30], [66, 30], [71, 30], [76, 31], [81, 32],
  [62, 37], [67, 37], [72, 37], [77, 38], [84, 41],
  [65, 44], [70, 44], [75, 45], [79, 46],
  [73, 51], [78, 52],
  // Oceania
  [80, 66], [85, 66], [89, 68],
  [82, 72], [87, 73], [91, 77],
];

export const WorldNodeMap: React.FC = () => {
  const [activeNode, setActiveNode] = useState<GlobalNode>(GLOBAL_NODES[1]); // LON default

  const getLocalNodeTime = (offset: number) => {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const target = new Date(utcMs + offset * 3600000);
    return target.toTimeString().slice(0, 5);
  };

  return (
    <div className="space-y-3">
      {/* Clickable city selectors */}
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tech tracking-wider">
        {GLOBAL_NODES.map((node, idx) => {
          const isActive = activeNode.code === node.code;
          return (
            <React.Fragment key={node.code}>
              <button
                type="button"
                onClick={() => setActiveNode(node)}
                className={`cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#DFFF00] px-1 py-0.5 ${
                  isActive ? 'text-[#DFFF00] font-bold' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {node.code}
              </button>
              {idx < GLOBAL_NODES.length - 1 && (
                <span className="text-neutral-600" aria-hidden="true">+</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Dotted World Map SVG */}
      <div className="relative w-full aspect-[2/1] bg-[#0D0D0D] border border-[#222222] overflow-hidden p-2">
        <svg viewBox="0 0 100 90" className="w-full h-full" aria-label="Global Studio Network Map">
          {/* Subtle grid crosshairs */}
          <line x1="0" y1="45" x2="100" y2="45" stroke="#1A1A1A" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
          <line x1="50" y1="0" x2="50" y2="90" stroke="#1A1A1A" strokeWidth="0.4" strokeDasharray="1.5 1.5" />

          {/* Continent matrix dots */}
          {MAP_DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.05" fill="#3A3A3A" />
          ))}

          {/* Node links */}
          <polyline
            points={GLOBAL_NODES.map((n) => `${n.xPct},${n.yPct}`).join(' ')}
            fill="none"
            stroke="#DFFF00"
            strokeWidth="0.35"
            strokeOpacity="0.35"
            strokeDasharray="1.2 1.2"
          />

          {/* Interactive Global Nodes */}
          {GLOBAL_NODES.map((node) => {
            const isActive = activeNode.code === node.code;
            return (
              <g
                key={node.code}
                className="cursor-pointer"
                onClick={() => setActiveNode(node)}
              >
                {isActive && (
                  <circle
                    cx={node.xPct}
                    cy={node.yPct}
                    r="4.2"
                    fill="none"
                    stroke="#DFFF00"
                    strokeWidth="0.5"
                    strokeOpacity="0.8"
                  />
                )}
                <circle
                  cx={node.xPct}
                  cy={node.yPct}
                  r={isActive ? '2.1' : '1.5'}
                  fill="#DFFF00"
                  fillOpacity={isActive ? 1 : 0.7}
                />
                <circle cx={node.xPct} cy={node.yPct} r="5" fill="transparent" />
              </g>
            );
          })}
        </svg>

        {/* Active Node Telemetry Readout */}
        <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[10px] font-mono-tech text-neutral-400 pointer-events-none">
          <span className="text-[#DFFF00]">
            {activeNode.city} [{activeNode.code}]
          </span>
          <span>
            {getLocalNodeTime(activeNode.utcOffset)} · {activeNode.latencyMs}ms
          </span>
        </div>
      </div>
    </div>
  );
};
