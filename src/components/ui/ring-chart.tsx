import React, { useState, createContext, useContext } from 'react';
import { motion } from 'framer-motion';

export interface RingData {
  label: string;
  value: number;
  maxValue: number;
  color?: string;
}

interface RingChartContextType {
  data: RingData[];
  size: number;
  strokeWidth: number;
  ringGap: number;
  baseInnerRadius: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  getRingRadius: (index: number) => number;
  colors: string[];
}

const RingChartContext = createContext<RingChartContextType | null>(null);

const DEFAULT_PALETTE = [
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#f43f5e', // Rose
  '#8b5cf6', // Purple
  '#06b6d4', // Cyan
  '#f59e0b', // Amber
  '#ec4899', // Pink
  '#a855f7', // Violet
];

export interface RingChartProps {
  data: RingData[];
  size?: number;
  strokeWidth?: number;
  ringGap?: number;
  baseInnerRadius?: number;
  hoveredIndex?: number | null;
  onHoverChange?: (index: number | null) => void;
  className?: string;
  children?: React.ReactNode;
}

export const RingChart: React.FC<RingChartProps> = ({
  data,
  size = 320,
  strokeWidth = 10,
  ringGap = 6,
  baseInnerRadius = 55,
  hoveredIndex: externalHoveredIndex,
  onHoverChange,
  className = '',
  children,
}) => {
  const [internalHoveredIndex, setInternalHoveredIndex] = useState<number | null>(null);

  const hoveredIndex = externalHoveredIndex !== undefined ? externalHoveredIndex : internalHoveredIndex;

  const setHoveredIndex = (idx: number | null) => {
    if (onHoverChange) {
      onHoverChange(idx);
    } else {
      setInternalHoveredIndex(idx);
    }
  };

  const getRingRadius = (index: number) => {
    return baseInnerRadius + index * (strokeWidth + ringGap);
  };

  return (
    <RingChartContext.Provider
      value={{
        data,
        size,
        strokeWidth,
        ringGap,
        baseInnerRadius,
        hoveredIndex,
        setHoveredIndex,
        getRingRadius,
        colors: DEFAULT_PALETTE,
      }}
    >
      <div className={`relative flex flex-col items-center justify-center ${className}`} style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
          {children}
        </svg>
      </div>
    </RingChartContext.Provider>
  );
};

export interface RingProps {
  index: number;
  color?: string;
  animate?: boolean;
  showGlow?: boolean;
  lineCap?: 'round' | 'butt';
}

export const Ring: React.FC<RingProps> = ({
  index,
  color: customColor,
  animate = true,
  showGlow = true,
  lineCap = 'round',
}) => {
  const ctx = useContext(RingChartContext);
  if (!ctx) return null;

  const { data, size, strokeWidth, hoveredIndex, setHoveredIndex, getRingRadius, colors } = ctx;
  const item = data[index];
  if (!item) return null;

  const radius = getRingRadius(index);
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const pct = Math.min(1, Math.max(0, item.value / (item.maxValue || 1)));
  const strokeDashoffset = circumference * (1 - pct);

  const color = customColor || item.color || colors[index % colors.length];
  const isHovered = hoveredIndex === index;
  const isDimmed = hoveredIndex !== null && !isHovered;

  return (
    <g
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      className="cursor-pointer transition-opacity duration-200"
      style={{ opacity: isDimmed ? 0.35 : 1 }}
    >
      {/* Background Track */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="rgba(255, 255, 255, 0.07)"
        strokeWidth={strokeWidth}
      />

      {/* Progress Arc */}
      <motion.circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={isHovered ? strokeWidth + 2 : strokeWidth}
        strokeLinecap={lineCap}
        strokeDasharray={circumference}
        initial={animate ? { strokeDashoffset: circumference } : { strokeDashoffset }}
        animate={{ strokeDashoffset }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
        transform={`rotate(-90 ${center} ${center})`}
        style={{
          filter: isHovered && showGlow ? `drop-shadow(0 0 8px ${color})` : 'none',
        }}
      />
    </g>
  );
};

export interface RingCenterProps {
  defaultLabel?: string;
  formatValue?: (value: number) => string;
  children?: (props: { hoveredItem: RingData | null; totalValue: number }) => React.ReactNode;
  className?: string;
}

export const RingCenter: React.FC<RingCenterProps> = ({
  defaultLabel = 'Total Budget',
  formatValue = (v) => `₹${v.toLocaleString()}`,
  children,
  className = '',
}) => {
  const ctx = useContext(RingChartContext);
  if (!ctx) return null;

  const { data, hoveredIndex } = ctx;
  const hoveredItem = hoveredIndex !== null ? data[hoveredIndex] : null;
  const totalValue = data.reduce((acc, d) => acc + d.value, 0);

  if (children) {
    return (
      <div className={`absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none ${className}`}>
        {children({ hoveredItem, totalValue })}
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none font-mono ${className}`}>
      <span className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">
        {hoveredItem ? hoveredItem.label : defaultLabel}
      </span>
      <span className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
        {hoveredItem ? formatValue(hoveredItem.value) : formatValue(totalValue)}
      </span>
      {hoveredItem && (
        <span className={`text-[11px] font-bold mt-1 ${hoveredItem.value > hoveredItem.maxValue ? 'text-rose-400' : 'text-emerald-400'}`}>
          {Math.round((hoveredItem.value / hoveredItem.maxValue) * 100)}% of limit
        </span>
      )}
    </div>
  );
};
