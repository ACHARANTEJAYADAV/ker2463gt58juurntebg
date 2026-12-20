import {useState} from 'react';
import {Pause, Play} from 'lucide-react';
import type {GpuTickerItem} from '../data/gpuData';

interface AutoScrollBarProps {
  items: GpuTickerItem[];
  onSelectItem: (item: GpuTickerItem) => void;
}

export function AutoScrollBar({items, onSelectItem}: AutoScrollBarProps) {
  const [paused, setPaused] = useState(false);
  const duplicated = [...items, ...items];

  return (
    <div
      className="marquee-container relative bg-[#0a0e1a] text-[#f8f9fb] h-9 border-b border-white/10 flex items-center overflow-hidden"
      data-paused={paused ? 'true' : 'false'}
      aria-label="Virtual hosting and training availability ticker"
    >
      {/* Smooth auto-scrolling track */}
      <div className="flex-1 overflow-hidden h-full flex items-center mask-fade">
        <div className="marquee-track flex items-center">
          {duplicated.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-center shrink-0"
              aria-hidden={idx >= items.length}
            >
              <button
                type="button"
                tabIndex={idx >= items.length ? -1 : 0}
                onClick={() => onSelectItem(item)}
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 h-9 text-[11px] sm:text-[12px] tracking-[0.01em] text-[#f8f9fb]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:-outline-offset-2"
              >
                <span className="font-medium group-hover:underline underline-offset-4">
                  {item.label}
                </span>
                <span className="text-[#f8f9fb]/40" aria-hidden="true">
                  /
                </span>
                <span className="text-[#c5ccdb] font-normal">
                  {item.detail}
                </span>
              </button>
              <span
                className="text-[#f8f9fb]/25 text-xs select-none"
                aria-hidden="true"
              >
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive pause/play control */}
      <div className="relative z-10 h-full flex items-center pl-2.5 pr-3 sm:pl-3 sm:pr-6 lg:pr-8 bg-[#0a0e1a] border-l border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume auto-scrolling bar' : 'Pause auto-scrolling bar'}
          className="inline-flex items-center justify-center gap-1.5 min-w-[28px] h-9 text-[11px] font-medium text-[#d8d8d0] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b4dff]"
        >
          {paused ? (
            <>
              <Play className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" aria-hidden="true" />
              <span className="hidden sm:inline">Pause</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
