import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Edit3, Trash2, Sliders, ArrowUpRight } from 'lucide-react';

// Define the type for the card data
export interface CardData {
  id: number | string;
  colorClass: string;
  date: string;
  title: string;
  description: string;
  progressPercent: string;
  progressValue: string;
  countdownText: string;
  targetAmount?: number;
  currentAmount?: number;
  monthlyTarget?: number;
}

// Define the props for the Card component
export interface CardProps {
  data: CardData;
  onEdit?: (data: CardData) => void;
  onUpdateProgress?: (data: CardData) => void;
  onDelete?: (id: number | string) => void;
}

// SVG component for 3 Dots / Ellipsis Menu
const EllipsisIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white/50 hover:text-white transition-colors">
    <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clipRule="evenodd" />
  </svg>
);

export const Card: React.FC<CardProps> = ({
  data,
  onEdit,
  onUpdateProgress,
  onDelete,
}) => {
  const {
    id,
    colorClass,
    date,
    title,
    description,
    progressPercent,
    progressValue,
    countdownText,
  } = data;

  const getBorderColor = (cls: string) => {
    switch (cls) {
      case 'green': return 'border-t-4 border-t-emerald-400';
      case 'orange': return 'border-t-4 border-t-amber-400';
      case 'red': return 'border-t-4 border-t-rose-500';
      case 'blue': return 'border-t-4 border-t-indigo-500';
      default: return 'border-t-4 border-t-accent';
    }
  };

  const getProgressColor = (cls: string) => {
    switch (cls) {
      case 'green': return 'bg-emerald-400';
      case 'orange': return 'bg-amber-400';
      case 'red': return 'bg-rose-500';
      case 'blue': return 'bg-indigo-500';
      default: return 'bg-accent';
    }
  };

  return (
    <div className={`card ${colorClass} liquid-glass rounded-2xl p-6 border border-white/10 ${getBorderColor(colorClass)} flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative`}>
      <div className="card-header flex items-center justify-between mb-3">
        <div className="date font-mono text-xs text-white/50">{date}</div>

        {/* Radix Dropdown Menu for 3-Dots Edit Options */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="p-1 rounded-lg hover:bg-white/10 transition-colors outline-none cursor-pointer">
              <EllipsisIcon />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="z-50 min-w-[180px] bg-zinc-900 border border-white/10 rounded-xl p-1.5 shadow-2xl animate-fade-in text-xs text-white"
              sideOffset={5}
              align="end"
            >
              <DropdownMenu.Item
                onClick={() => onEdit?.(data)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer outline-none transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-white/70" />
                <span>Edit Goal Details</span>
              </DropdownMenu.Item>

              <DropdownMenu.Item
                onClick={() => onUpdateProgress?.(data)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 cursor-pointer outline-none transition-colors text-emerald-400"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Update Progress Amount</span>
              </DropdownMenu.Item>

              <DropdownMenu.Separator className="h-px bg-white/10 my-1" />

              <DropdownMenu.Item
                onClick={() => onDelete?.(id)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-rose-500/20 text-rose-400 cursor-pointer outline-none transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Goal</span>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      <div className="card-body mb-4">
        <h3 className="text-lg font-bold text-white capitalize mb-1">{title}</h3>
        <p className="text-xs text-white/60 mb-4">{description}</p>
        <div className="progress space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Progress</span>
            <span className="text-white font-semibold">{progressValue}</span>
          </div>
          <div className="progress-bar w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-500 ${getProgressColor(colorClass)}`} style={{ width: progressPercent }} />
          </div>
        </div>
      </div>

      {/* Clean Card Footer (Avatar stack removed per request) */}
      <div className="card-footer pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-xs font-mono text-white/40">Status: Active Goal</span>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onUpdateProgress?.(data);
          }}
          className="btn-countdown text-xs font-mono px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 hover:text-white hover:bg-white/[0.08] transition-all flex items-center gap-1 cursor-pointer"
        >
          <span>{countdownText}</span>
          <ArrowUpRight className="w-3 h-3 text-accent" />
        </a>
      </div>
    </div>
  );
};

export default Card;
