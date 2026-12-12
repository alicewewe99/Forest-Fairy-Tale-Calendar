import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FolkCorner } from './FolkOrnaments';

interface MonthSelectorProps {
  currentYear: number;
  currentMonth: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

export const MonthSelector: React.FC<MonthSelectorProps> = ({
  currentYear,
  currentMonth,
  onYearChange,
  onMonthChange,
  onPrevMonth,
  onNextMonth,
}) => {
  const years = [
    { y: 2026, label: '2026 年 (民國115)' },
    { y: 2027, label: '2027 年 (民國116)' },
    { y: 2028, label: '2028 年 (民國117)' },
    { y: 2029, label: '2029 年 (民國118)' },
    { y: 2030, label: '2030 年 (民國119)' },
    { y: 2031, label: '2031 年 (民國120)' },
    { y: 2032, label: '2032 年 (民國121)' },
    { y: 2033, label: '2033 年 (民國122)' },
  ];

  return (
    <div className="folk-paper-card relative rounded-2xl p-3 sm:p-4 overflow-hidden">
      <FolkCorner position="tl" className="absolute top-1 left-1 opacity-75" />
      <FolkCorner position="tr" className="absolute top-1 right-1 opacity-75" />

      {/* Single Row: [上個月] [年/月下拉] [下個月] */}
      <div className="relative flex items-center justify-between gap-2">
        <button
          id="prevMonthBtn"
          onClick={onPrevMonth}
          className="min-h-[44px] px-3 sm:px-4 py-2 bg-[#F6E4C1] hover:bg-[#EED29E] active:scale-95 text-[#4A2213] rounded-xl flex items-center gap-1 font-bold text-sm sm:text-base border border-[#C88F4B] transition cursor-pointer shrink-0 whitespace-nowrap"
          title="切換至上個月"
        >
          <ChevronLeft className="w-5 h-5 text-[#B83B28]" />
          <span>上個月</span>
        </button>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap sm:flex-nowrap">
          <select
            id="yearSelect"
            value={currentYear}
            onChange={(e) => onYearChange(parseInt(e.target.value, 10))}
            className="min-h-[44px] font-folk-display bg-[#FFFDF8] text-[#382015] font-bold text-base sm:text-lg rounded-xl px-2.5 sm:px-3.5 py-1.5 border border-[#C88F4B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B28] cursor-pointer tabular-nums"
          >
            {years.map(({ y, label }) => (
              <option key={y} value={y}>
                {label}
              </option>
            ))}
          </select>

          <select
            id="monthSelect"
            value={currentMonth}
            onChange={(e) => onMonthChange(parseInt(e.target.value, 10))}
            className="min-h-[44px] font-folk-display bg-[#FFFDF8] text-[#382015] font-bold text-base sm:text-lg rounded-xl px-2.5 sm:px-3.5 py-1.5 border border-[#C88F4B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B28] cursor-pointer tabular-nums"
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i} value={i}>
                {i + 1} 月
              </option>
            ))}
          </select>
        </div>

        <button
          id="nextMonthBtn"
          onClick={onNextMonth}
          className="min-h-[44px] px-3 sm:px-4 py-2 bg-[#F6E4C1] hover:bg-[#EED29E] active:scale-95 text-[#4A2213] rounded-xl flex items-center gap-1 font-bold text-sm sm:text-base border border-[#C88F4B] transition cursor-pointer shrink-0 whitespace-nowrap"
          title="切換至下個月"
        >
          <span>下個月</span>
          <ChevronRight className="w-5 h-5 text-[#B83B28]" />
        </button>
      </div>

      {/* Quick year switch segmented control */}
      <div className="flex items-center justify-center gap-2 mt-2.5 pt-2.5 border-t border-[#E4CBA4] flex-wrap">
        <span className="text-xs text-[#7A4A30] font-medium">快速切換</span>
        <div className="inline-flex items-center gap-1 p-0.5 rounded-xl bg-[#F3E2C3] border border-[#D9B074]">
          {[2026, 2027, 2028].map((yr) => (
            <button
              key={yr}
              id={`quickYearBtn-${yr}`}
              onClick={() => onYearChange(yr)}
              className={`text-xs px-3 py-1 rounded-lg font-bold transition cursor-pointer tabular-nums whitespace-nowrap ${
                currentYear === yr
                  ? 'bg-[#7A3021] text-[#FFF8EC] shadow-2xs'
                  : 'text-[#5A2F1C] hover:bg-[#FAF0DB]'
              }`}
            >
              {yr}年 (民國{yr - 1911})
            </button>
          ))}
        </div>
      </div>

      {/* Quiet metadata caption */}
      <div className="text-center text-[11px] sm:text-xs text-[#7A4A30] mt-2 flex items-center justify-center gap-2 flex-wrap">
        <span>行政院人事行政總處最新標準</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#9E1B32] font-bold">休假日粉紅底紅字</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#9E1B32] font-bold">含台灣國定假日標註</span>
      </div>
    </div>
  );
};
