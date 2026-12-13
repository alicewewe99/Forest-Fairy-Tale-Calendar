import React, { useState, useEffect } from 'react';
import { Copy, RotateCcw, PenLine, Check, X } from 'lucide-react';
import { formatDateKey, getFullLunarInfo } from '../data/calendarData';

interface TodayBarProps {
  customShortMemos: Record<string, string>;
  onSaveShortMemo: (dateKey: string, text: string) => void;
  onCopyToday: () => void;
  onGoToToday: () => void;
}

const QUICK_MEMO_CHIPS = [
  '💼 開會',
  '💉 看診',
  '🥬 買菜',
  '🎂 慶生',
  '☕️ 約會',
];

export const TodayBar: React.FC<TodayBarProps> = ({
  customShortMemos,
  onSaveShortMemo,
  onCopyToday,
  onGoToToday,
}) => {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  const todayKey = formatDateKey(y, m, d);

  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const w = weekDays[now.getDay()];
  const lunarInfo = getFullLunarInfo(y, m, d);

  const todayFormattedString = `${y}年${m + 1}月${d}日 農曆${lunarInfo.monthName}${lunarInfo.dayName}${lunarInfo.jieQi ? ` (${lunarInfo.jieQi})` : ''} ${w}`;

  const [memoDateKey, setMemoDateKey] = useState<string>(todayKey);
  const savedMemo = customShortMemos[memoDateKey] || '';
  const [draftMemo, setDraftMemo] = useState<string>(savedMemo);

  useEffect(() => {
    setDraftMemo(customShortMemos[memoDateKey] || '');
  }, [memoDateKey, customShortMemos]);

  const handleSave = () => {
    onSaveShortMemo(memoDateKey, draftMemo.trim());
  };

  const handleClear = () => {
    setDraftMemo('');
    onSaveShortMemo(memoDateKey, '');
  };

  const handleChipClick = (chip: string) => {
    const next = draftMemo.trim() ? `${draftMemo.trim()} ${chip}`.slice(0, 32) : chip;
    setDraftMemo(next);
    onSaveShortMemo(memoDateKey, next);
  };

  const isEditingToday = memoDateKey === todayKey;
  const isDirty = draftMemo.trim() !== savedMemo.trim();

  return (
    <div className="folk-paper-card rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 space-y-2.5">
      {/* Row 1: Today Lunar/Solar Date + Copy & Jump */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#F6E6C6] border border-[#C98E4B] overflow-hidden shadow-2xs shrink-0">
            <img
              src="/apple-touch-icon.png?v=3"
              alt="花栗鼠與貓熊今日標誌"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] text-[#7D4930] font-medium">
              今日日期 · {lunarInfo.ganZhiYear}年（{lunarInfo.zodiac}）· 紅金框標示
            </div>
            <div
              id="todayBannerText"
              className="font-folk-display text-sm sm:text-base font-bold text-[#382015] tabular-nums leading-snug"
            >
              {todayFormattedString}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="copyTodayBtn"
            type="button"
            onClick={onCopyToday}
            className="min-h-[40px] bg-[#F5E2BE] hover:bg-[#EDD19C] active:scale-95 text-[#432012] text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer border border-[#C9914C] whitespace-nowrap shrink-0"
            title="複製當天日期（格式：年月日農曆日期星期）"
          >
            <Copy className="w-3.5 h-3.5 text-[#8E3A24]" />
            <span>複製當天日期</span>
          </button>

          <button
            id="goToTodayBtn"
            type="button"
            onClick={onGoToToday}
            className="min-h-[40px] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-95 text-[#FFF9EE] text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl transition shadow-2xs flex items-center gap-1.5 cursor-pointer border border-[#7E2416] whitespace-nowrap shrink-0"
            title="立即回到今天的月份與日曆"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#F6D07A]" />
            <span>回到今天</span>
          </button>
        </div>
      </div>

      {/* Row 2: Daily Short Memo (當日簡短備忘錄) */}
      <div className="pt-2.5 border-t border-[#E4CBA4] space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <label
              htmlFor="dailyShortMemoInput"
              className="font-folk-display text-xs sm:text-sm font-bold text-[#4A2213] flex items-center gap-1.5 whitespace-nowrap"
            >
              <PenLine className="w-3.5 h-3.5 text-[#B83B28]" />
              <span>當日簡短備忘錄</span>
            </label>
            <input
              id="dailyShortMemoDatePicker"
              type="date"
              min="2026-01-01"
              max="2033-12-31"
              value={memoDateKey}
              onChange={(e) => {
                if (e.target.value) setMemoDateKey(e.target.value);
              }}
              aria-label="選擇簡短備忘錄日期"
              className="text-xs font-bold text-[#6B3721] bg-[#F7E8CC] border border-[#CFA268] rounded-lg px-2 py-1 tabular-nums outline-none focus:border-[#B83B28] cursor-pointer"
            />
            {!isEditingToday && (
              <button
                type="button"
                onClick={() => setMemoDateKey(todayKey)}
                className="text-[11px] font-bold text-[#B83B28] hover:underline cursor-pointer whitespace-nowrap"
              >
                切回今日
              </button>
            )}
          </div>

          <span className="text-[11px] text-[#7D4930] tabular-nums">
            顯示於月曆格內 · {draftMemo.length}/32 字
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="relative flex-grow min-w-0">
            <input
              id="dailyShortMemoInput"
              type="text"
              maxLength={32}
              value={draftMemo}
              onChange={(e) => setDraftMemo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSave();
                }
              }}
              placeholder={
                isEditingToday
                  ? '輸入今日簡短備忘（例：下午3點看牙醫、買鮮奶...）'
                  : `輸入 ${memoDateKey} 簡短備忘...`
              }
              className="w-full min-h-[40px] bg-[#FFFDF8] border border-[#CFA268] focus:border-[#B83B28] focus-visible:ring-2 focus-visible:ring-[#B83B28]/20 rounded-xl pl-3 pr-8 py-1.5 text-xs sm:text-sm text-[#382015] placeholder:text-[#9A6F50] outline-none transition"
            />
            {(draftMemo || savedMemo) && (
              <button
                id="clearShortMemoBtn"
                type="button"
                onClick={handleClear}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#8E5B3A] hover:text-[#9E1B32] p-1 rounded-lg transition cursor-pointer"
                title="清除該日簡短備忘"
                aria-label="清除簡短備忘"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            id="saveShortMemoBtn"
            type="button"
            onClick={handleSave}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0 border ${
              isDirty
                ? 'bg-[#B83B28] hover:bg-[#9B2F1F] text-[#FFF9EE] border-[#7E2416]'
                : 'bg-[#556B4E] hover:bg-[#44573E] text-[#FFF9EE] border-[#3F5139]'
            }`}
            title="儲存當日簡短備忘錄並顯示於月曆"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isDirty ? '儲存備忘' : savedMemo ? '已儲存' : '儲存'}</span>
          </button>
        </div>

        {/* Quick 1-Tap Memo Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[11px] font-bold text-[#7A4A30] shrink-0">快速填入</span>
          {QUICK_MEMO_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleChipClick(chip)}
              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#F7E8CC] hover:bg-[#EED29E] text-[#4A2213] border border-[#D4A662] transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
