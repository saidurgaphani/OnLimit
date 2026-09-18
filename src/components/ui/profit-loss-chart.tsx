import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ProfitLossItem {
  month: string;
  pnl: number;
  [key: string]: any;
}

export interface ProfitLossChartProps {
  data: ProfitLossItem[];
  xDataKey?: string;
  pnlKey?: string;
  height?: number;
}

export const ProfitLossChart: React.FC<ProfitLossChartProps> = ({
  data,
  xDataKey = 'month',
  pnlKey = 'pnl',
  height = 240,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const values = data.map((d) => Number(d[pnlKey]) || 0);
  const maxAbs = Math.max(...values.map((v) => Math.abs(v)), 10000);
  const yBound = Math.ceil(maxAbs / 10000) * 10000 || 50000;

  const viewBoxWidth = 1000;
  const viewBoxHeight = 220;
  const paddingLeft = 60;
  const paddingRight = 30;
  const paddingTop = 20;
  const paddingBottom = 40;
  const chartHeight = viewBoxHeight - paddingTop - paddingBottom;
  const chartWidth = viewBoxWidth - paddingLeft - paddingRight;

  const getY = (val: number) => {
    const ratio = (val - (-yBound)) / (yBound * 2);
    return viewBoxHeight - paddingBottom - ratio * chartHeight;
  };

  const getX = (index: number) => {
    if (data.length <= 1) return paddingLeft;
    return paddingLeft + index * (chartWidth / (data.length - 1));
  };

  const zeroY = getY(0);

  // Compute line segments with exact zero baseline intersection split
  const renderSegments = () => {
    const segments: { x1: number; y1: number; x2: number; y2: number; color: string; key: string }[] = [];

    for (let i = 1; i < data.length; i++) {
      const v1 = Number(data[i - 1][pnlKey]) || 0;
      const v2 = Number(data[i][pnlKey]) || 0;
      const x1 = getX(i - 1);
      const y1 = getY(v1);
      const x2 = getX(i);
      const y2 = getY(v2);

      if ((v1 >= 0 && v2 >= 0) || (v1 < 0 && v2 < 0)) {
        // Same sign segment
        segments.push({
          x1,
          y1,
          x2,
          y2,
          color: v1 >= 0 ? '#10b981' : '#f43f5e',
          key: `seg-${i}`,
        });
      } else {
        // Crosses zero - calculate exact zero intersection point
        const t = (0 - v1) / (v2 - v1);
        const xMid = x1 + t * (x2 - x1);

        segments.push({
          x1,
          y1,
          x2: xMid,
          y2: zeroY,
          color: v1 >= 0 ? '#10b981' : '#f43f5e',
          key: `seg-${i}-a`,
        });

        segments.push({
          x1: xMid,
          y1: zeroY,
          x2,
          y2,
          color: v2 >= 0 ? '#10b981' : '#f43f5e',
          key: `seg-${i}-b`,
        });
      }
    }

    return segments;
  };

  return (
    <div className="w-full relative select-none font-mono">
      {/* Legend & Baseline Header */}
      <div className="flex items-center justify-between mb-2 text-xs font-mono">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-white/80 font-medium">Profit / Gain (+P&L)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
            <span className="text-white/80 font-medium">Loss / Deficit (-P&L)</span>
          </div>
        </div>

        <div className="text-[11px] text-white/50 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/10">
          Zero Line: <span className="text-white font-bold">₹0.00 Break-even</span>
        </div>
      </div>

      {/* SVG Canvas Container spanning 100% width */}
      <div className="relative w-full" style={{ height: `${height}px` }}>
        <svg
          className="w-full h-full"
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          preserveAspectRatio="none"
        >
          {/* Y Axis Grid Lines */}
          {[-yBound, -yBound / 2, 0, yBound / 2, yBound].map((val, idx) => {
            const y = getY(val);
            const isZero = val === 0;
            return (
              <g key={idx}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={viewBoxWidth - paddingRight}
                  y2={y}
                  stroke={isZero ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.06)'}
                  strokeDasharray={isZero ? 'none' : '3 3'}
                  strokeWidth={isZero ? 1.5 : 1}
                />
                <text
                  x={paddingLeft - 10}
                  y={y + 3}
                  fill={isZero ? '#ffffff' : 'rgba(255, 255, 255, 0.4)'}
                  fontSize="11"
                  textAnchor="end"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={isZero ? 'bold' : 'normal'}
                >
                  {val === 0 ? '₹0' : `${val > 0 ? '+' : ''}₹${val / 1000}k`}
                </text>
              </g>
            );
          })}

          {/* Line Segments */}
          {renderSegments().map((seg, idx) => (
            <motion.line
              key={seg.key}
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke={seg.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            />
          ))}

          {/* Data Nodes */}
          {data.map((item, i) => {
            const cx = getX(i);
            const cy = getY(item[pnlKey]);
            const isPos = item[pnlKey] >= 0;
            const isHovered = hoveredIndex === i;

            return (
              <g key={i}>
                {isHovered && (
                  <line
                    x1={cx}
                    y1={paddingTop}
                    x2={cx}
                    y2={viewBoxHeight - paddingBottom}
                    stroke="rgba(255, 255, 255, 0.25)"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                )}

                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? 6 : 4}
                  fill={isPos ? '#10b981' : '#f43f5e'}
                  stroke="#09090b"
                  strokeWidth="2.5"
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

          {/* Inline X-Axis Month Labels */}
          {data.map((item, idx) => (
            <text
              key={idx}
              x={getX(idx)}
              y={viewBoxHeight - 12}
              fill="rgba(255, 255, 255, 0.5)"
              fontSize="11"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
            >
              {item[xDataKey]}
            </text>
          ))}
        </svg>

        {/* Hover Target Overlay for Floating Tooltip */}
        <div className="absolute inset-0 flex z-20 pl-[60px] pr-[30px] pb-[35px] pt-[15px]">
          {data.map((item, i) => (
            <div
              key={i}
              className="flex-1 h-full cursor-pointer relative"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <AnimatePresence>
                {hoveredIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute -top-16 left-1/2 -translate-x-1/2 bg-zinc-950/95 border border-white/15 rounded-2xl p-3 shadow-2xl backdrop-blur-xl min-w-[140px] pointer-events-none z-30 font-mono text-xs"
                  >
                    <p className="font-semibold text-white/70 text-[11px] border-b border-white/10 pb-1 mb-1.5 text-center">
                      {item[xDataKey]}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          item[pnlKey] >= 0
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {item[pnlKey] >= 0 ? 'PROFIT' : 'LOSS'}
                      </span>
                      <span className={`font-bold ${item[pnlKey] >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {item[pnlKey] >= 0 ? '+' : ''}₹{Number(item[pnlKey]).toLocaleString()}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
