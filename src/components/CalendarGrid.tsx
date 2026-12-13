import React from 'react';
import { formatDateKey, getHolidayInfo, getLunarText } from '../data/calendarData';
import { FolkCorner } from './FolkOrnaments';

interface CalendarGridProps {
  currentYear: number;
  currentMonth: number;
  customStamps: Record<string, string[]>;
  customNotes?: Record<string, string>;
  customShortMemos?: Record<string, string>;
  selectedStamp?: string;
  onCellClick: (dateKey: string) => void;
  onOpenNote: (dateKey: string) => void;
  onOpenNotesFolder?: () => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentYear,
  currentMonth,
  customStamps,
  customNotes = {},
  customShortMemos = {},
  selectedStamp = '🌰',
  onCellClick,
  onOpenNote,
  onOpenNotesFolder,
}) => {
  const firstDay = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const weekDays = [
    { label: "週日", isSun: true },
    { label: "週一", isSun: false },
    { label: "週二", isSun: false },
    { label: "週三", isSun: false },
    { label: "週四", isSun: false },
    { label: "週五", isSun: false },
    { label: "週六", isSat: true }
  ];

  // 1. Previous month trailing cells
  const prevCells = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    prevCells.push(
      <div
        key={`prev-${d}`}
        className="h-[88px] sm:h-[104px] bg-[#F2E6D2]/65 border border-[#DFC49B]/55 rounded-xl p-1 sm:p-1.5 flex flex-col justify-between opacity-50 select-none"
      >
        <div className="w-full text-left leading-none">
          <span className="text-xs font-bold text-[#9C7A5B] tabular-nums">{d}</span>
        </div>
        <div className="h-4 flex items-center justify-center text-[10px] text-[#A8896B]">上月</div>
        <div className="w-full text-center text-[9px] text-[#B89A7C]">· · ·</div>
      </div>
    );
  }

  // 2. Current month active cells
  const currentCells = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = formatDateKey(currentYear, currentMonth, d);
    const dayOfWeek = (firstDay + d - 1) % 7;
    const { holiday, isOff } = getHolidayInfo(currentYear, currentMonth, d, dayOfWeek);
    const lunar = getLunarText(currentYear, currentMonth, d);
    const stamps = customStamps[dateKey] || [];
    const isToday = dateKey === todayKey;
    const noteText = customNotes[dateKey] || '';
    const hasNote = Boolean(noteText.trim());
    const shortMemo = (customShortMemos[dateKey] || '').trim();
    const hasShortMemo = Boolean(shortMemo);

    // Preserve explicit requirement: "休假日粉紅色底色和紅色字體明顯標註" harmonized with folk gouache palette
    const bgClass = isOff
      ? "bg-[#FAD4D8] border-[#E295A0] hover:bg-[#F6C4CA]"
      : "bg-[#FFFDF8] border-[#E2C8A0] hover:bg-[#FCF3E2]";

    const textNumClass = isOff
      ? "text-[#9E1B32] font-black"
      : dayOfWeek === 0 || dayOfWeek === 6
        ? "text-[#9E1B32] font-bold"
        : "text-[#382015] font-bold";

    const textLunarClass = isOff
      ? "text-[#7D182C] font-bold"
      : "text-[#6D442B] font-medium";

    const todayRing = isToday
      ? "ring-2 ring-[#D69635] ring-offset-1 ring-offset-[#FFFBF2] border-2 border-[#B83B28] shadow-sm z-10"
      : "";

    const handleCellClick = () => {
      if (selectedStamp === 'NOTE') {
        onOpenNote(dateKey);
      } else {
        onCellClick(dateKey);
      }
    };

    currentCells.push(
      <div
        key={dateKey}
        id={`calCell-${dateKey}`}
        onClick={handleCellClick}
        className={`group relative h-[88px] sm:h-[104px] rounded-xl p-1 sm:p-1.5 flex flex-col justify-between transition-colors duration-150 active:scale-[0.97] cursor-pointer border ${bgClass} ${todayRing}`}
        title={`${dateKey} 農曆：${lunar}${holiday ? ` · ${holiday.name}` : ''}${hasShortMemo ? ` · 備忘：${shortMemo}` : ''}${hasNote ? ` · 【筆記】${noteText}` : ''}`}
      >
        {/* Top: Day number + Note icon + Today/Holiday labels */}
        <div className="w-full flex items-center justify-between leading-none pointer-events-none">
          <div className="flex items-center gap-0.5 sm:gap-1">
            <span className={`text-xs sm:text-sm tabular-nums ${textNumClass}`}>
              {d}
            </span>
            {hasNote && (
              <button
                type="button"
                id={`noteBadge-${dateKey}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenNote(dateKey);
                }}
                className="pointer-events-auto text-xs leading-none hover:scale-125 transition-transform active:scale-95 cursor-pointer"
                title={`📝 筆記：${noteText}`}
              >
                📝
              </button>
            )}
          </div>
          <div className="flex items-center gap-0.5">
            {isToday && (
              <span className="text-[9px] px-1 py-0.5 rounded font-bold bg-[#B83B28] text-[#FFF9EE] leading-none">
                今日
              </span>
            )}
            {holiday && holiday.isNationalHoliday && (
              <span className="text-[9px] px-1 py-0.5 rounded font-bold bg-[#9E1B32] text-[#FFF9EE] leading-none">
                國定假
              </span>
            )}
          </div>
        </div>

        {/* Middle: Stamps + Short Daily Memo preview */}
        <div className="w-full flex flex-col items-center justify-center gap-0.5 pointer-events-none overflow-hidden">
          <div className="h-4 sm:h-5 flex items-center justify-center gap-0.5 text-xs sm:text-sm leading-none">
            {stamps.length > 0 ? (
              stamps.map((s, idx) => (
                <span key={idx} className="select-none">
                  {s}
                </span>
              ))
            ) : (
              !hasShortMemo && <span className="opacity-0 text-[10px]">·</span>
            )}
          </div>
          {hasShortMemo && (
            <div
              className={`w-full px-1 py-0.5 rounded text-[9px] sm:text-[10px] font-bold truncate text-center leading-tight border ${
                isOff
                  ? 'bg-[#FFF5F6]/90 border-[#DF98A4] text-[#7D182C]'
                  : 'bg-[#FFF3D6] border-[#D5A35D]/75 text-[#4A2213]'
              }`}
            >
              {shortMemo}
            </div>
          )}
        </div>

        {/* Bottom: Lunar / solar term / festival */}
        <div className="w-full text-center px-0.5 pointer-events-none leading-none">
          <span className={`text-[9px] sm:text-[10px] truncate block ${textLunarClass}`}>
            {lunar}
          </span>
        </div>
      </div>
    );
  }

  // 3. Next month cells to strictly maintain invariant 42 cells (6 rows x 7 columns)
  const totalRenderedSoFar = firstDay + daysInMonth;
  const remaining = 42 - totalRenderedSoFar;
  const nextCells = [];
  for (let i = 1; i <= remaining; i++) {
    nextCells.push(
      <div
        key={`next-${i}`}
        className="h-[88px] sm:h-[104px] bg-[#F2E6D2]/65 border border-[#DFC49B]/55 rounded-xl p-1 sm:p-1.5 flex flex-col justify-between opacity-50 select-none"
      >
        <div className="w-full text-left leading-none">
          <span className="text-xs font-bold text-[#9C7A5B] tabular-nums">{i}</span>
        </div>
        <div className="h-4 flex items-center justify-center text-[10px] text-[#A8896B]">下月</div>
        <div className="w-full text-center text-[9px] text-[#B89A7C]">· · ·</div>
      </div>
    );
  }

  // Count total off days and notes/memos this month
  let totalOffDays = 0;
  let totalNotesThisMonth = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const dayOfWeek = (firstDay + d - 1) % 7;
    const { isOff } = getHolidayInfo(currentYear, currentMonth, d, dayOfWeek);
    if (isOff) totalOffDays++;
    const key = formatDateKey(currentYear, currentMonth, d);
    if ((customNotes[key] && customNotes[key].trim()) || (customShortMemos[key] && customShortMemos[key].trim())) {
      totalNotesThisMonth++;
    }
  }

  return (
    <div className="folk-paper-card relative rounded-3xl p-2.5 sm:p-4 overflow-hidden">
      <FolkCorner position="tl" className="absolute top-1 left-1 opacity-75" />
      <FolkCorner position="tr" className="absolute top-1 right-1 opacity-75" />
      <FolkCorner position="bl" className="absolute bottom-1 left-1 opacity-65" />
      <FolkCorner position="br" className="absolute bottom-1 right-1 opacity-65" />

      {/* Week Headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 mb-2 text-center">
        {weekDays.map((w, idx) => (
          <div
            key={idx}
            className={`font-folk-display py-1.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide border ${
              w.isSun || w.isSat
                ? 'bg-[#F8D8DC] border-[#E4A1AB] text-[#9E1B32]'
                : 'bg-[#F4E2BE] border-[#D9B074] text-[#4A2213]'
            }`}
          >
            {w.label}
          </div>
        ))}
      </div>

      {/* Invariant 42 Cells Fixed Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5" id="calendarFixedGrid">
        {prevCells}
        {currentCells}
        {nextCells}
      </div>

      {/* Legend & Monthly Summary */}
      <div className="mt-3.5 pt-3 border-t border-[#E4CBA4] flex flex-wrap items-center justify-between gap-2.5 text-xs text-[#6B432C]">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="font-bold text-[#4A2213]">圖例</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 border border-[#C98E4B] bg-[#FFFDF8] rounded-sm" />
            <span>上班日</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#9E1B32] font-medium">
            <span className="w-3.5 h-3.5 border border-[#E295A0] bg-[#FAD4D8] rounded-sm" />
            <span>放假日</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[9px] px-1 py-0.5 rounded font-bold bg-[#9E1B32] text-[#FFF9EE] leading-none">
              國定假
            </span>
            <span>國定假日</span>
          </span>
          {onOpenNotesFolder ? (
            <button
              type="button"
              id="legendOpenNotesFolderBtn"
              onClick={onOpenNotesFolder}
              className="inline-flex items-center gap-1 font-bold text-[#7A3021] hover:text-[#B83B28] underline underline-offset-4 decoration-[#C98E4B] transition cursor-pointer"
              title="開啟筆記資料夾"
            >
              <span>📁</span>
              <span>筆記資料夾</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1">
              <span>📝</span>
              <span>日期筆記</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 flex-wrap text-xs">
          <span className="text-[#5E3622] font-medium tabular-nums">
            本月放假 <strong className="text-[#9E1B32] text-sm font-black">{totalOffDays}</strong> 天
          </span>
          {totalNotesThisMonth > 0 && (
            <>
              <span className="text-[#C98E4B]" aria-hidden="true">·</span>
              <button
                type="button"
                id="summaryOpenNotesFolderBtn"
                onClick={onOpenNotesFolder}
                className="font-bold text-[#7A3021] hover:text-[#B83B28] underline underline-offset-4 decoration-[#D69635] transition cursor-pointer tabular-nums"
                title="點擊開啟筆記資料夾"
              >
                📁 本月筆記 {totalNotesThisMonth} 則
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
