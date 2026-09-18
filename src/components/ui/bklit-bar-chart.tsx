import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface BarChartSeries {
  dataKey: string;
  name: string;
  fill: string;
}

export interface BarChartItem {
  [key: string]: any;
}

export interface BklitBarChartProps {
  data: BarChartItem[];
  xDataKey: string;
  series: BarChartSeries[];
  height?: number;
  formatYValue?: (val: number) => string;
  formatTooltipValue?: (val: number) => string;
}

export const BklitBarChart: React.FC<BklitBarChartProps> = ({
  data,
  xDataKey,
  series,
  height = 260,
  formatYValue = (v) => `₹${v / 1000}k`,
  formatTooltipValue = (v) => `₹${v.toLocaleString()}`,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredSeries, setHoveredSeries] = useState<string | null>(null);

  // Compute Max Value across all series
  const maxRawValue = Math.max(
    ...data.flatMap((item) => series.map((s) => Number(item[s.dataKey]) || 0)),
    1000
  );

  // Round max value up for clean axis steps
  const yMax = Math.ceil(maxRawValue / 25000) * 25000 || 100000;
  const yTicks = [yMax, yMax * 0.75, yMax * 0.5, yMax * 0.25, 0];

  return (
    <div className="w-full relative select-none font-mono">
      {/* Chart Canvas */}
      <div className="relative flex flex-col justify-between" style={{ height: `${height}px` }}>
        {/* Y Axis Grid Lines & Labels */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
          {yTicks.map((tick, idx) => (
            <div key={idx} className="flex items-center w-full">
              <span className="w-12 text-[10px] text-white/40 font-mono text-right pr-2 shrink-0">
                {formatYValue(tick)}
              </span>
              <div className="flex-1 h-px bg-white/[0.06] border-t border-dashed border-white/10" />
            </div>
          ))}
        </div>

        {/* Bars Container */}
        <div className="relative flex-1 ml-12 flex items-end justify-between pt-6 z-10">
          {data.map((item, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className="relative flex-1 h-full flex flex-col justify-end items-center group cursor-pointer px-1"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  setHoveredSeries(null);
                }}
              >
                {/* Column Highlight Background on Hover */}
                {isHovered && (
                  <motion.div
                    layoutId="barHoverHighlight"
                    className="absolute inset-x-0.5 inset-y-0 bg-white/[0.06] rounded-xl border border-white/10 z-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  />
                )}

                {/* Floating Tooltip Box */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute -top-24 z-30 bg-zinc-950/95 border border-white/15 rounded-2xl p-3 shadow-2xl backdrop-blur-xl min-w-[140px] pointer-events-none"
                    >
                      <p className="font-semibold text-white/70 text-[11px] border-b border-white/10 pb-1 mb-1.5 text-center">
                        {item[xDataKey]}
                      </p>
                      <div className="space-y-1">
                        {series.map((s) => (
                          <div key={s.dataKey} className="flex items-center justify-between gap-3 text-xs">
                            <span style={{ color: s.fill }} className="font-medium">
                              {s.name} :
                            </span>
                            <span className="font-bold text-white">
                              {formatTooltipValue(Number(item[s.dataKey]) || 0)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Grouped Bars */}
                <div className="w-full flex items-end justify-center gap-1.5 z-10 h-full pb-1">
                  {series.map((s, sIdx) => {
                    const value = Number(item[s.dataKey]) || 0;
                    const heightPercent = Math.min((value / yMax) * 100, 100);
                    const isOtherSeriesHovered = hoveredSeries !== null && hoveredSeries !== s.dataKey;
                    const isOtherColumnHovered = hoveredIndex !== null && !isHovered;

                    return (
                      <div
                        key={s.dataKey}
                        className="flex-1 max-w-[28px] h-full flex items-end"
                        onMouseEnter={() => setHoveredSeries(s.dataKey)}
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPercent}%` }}
                          transition={{
                            type: 'spring',
                            stiffness: 110,
                            damping: 16,
                            delay: index * 0.04 + sIdx * 0.02,
                          }}
                          style={{ backgroundColor: s.fill }}
                          className={`w-full rounded-t-md transition-all duration-200 ${
                            isOtherSeriesHovered || isOtherColumnHovered ? 'opacity-35' : 'opacity-100'
                          } shadow-lg`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* X Axis Labels */}
        <div className="ml-12 flex justify-between pt-3 border-t border-white/10 z-10">
          {data.map((item, idx) => (
            <div key={idx} className="flex-1 text-center text-xs font-mono text-white/50">
              {item[xDataKey]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
