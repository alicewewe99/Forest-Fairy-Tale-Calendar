import React from 'react';
import { Copy, RotateCcw } from 'lucide-react';
import { getFullLunarInfo } from '../data/calendarData';

interface TodayBarProps {
  onCopyToday: () => void;
  onGoToToday: () => void;
}

export const TodayBar: React.FC<TodayBarProps> = ({ onCopyToday, onGoToToday }) => {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const d = now.getDate();
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const w = weekDays[now.getDay()];
  const lunarInfo = getFullLunarInfo(y, m, d);

  const todayFormattedString = `${y}年${m + 1}月${d}日 農曆${lunarInfo.monthName}${lunarInfo.dayName}${lunarInfo.jieQi ? ` (${lunarInfo.jieQi})` : ''} ${w}`;

  return (
    <div className="folk-paper-card rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-3">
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
          onClick={onCopyToday}
          className="min-h-[40px] bg-[#F5E2BE] hover:bg-[#EDD19C] active:scale-95 text-[#432012] text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer border border-[#C9914C] whitespace-nowrap shrink-0"
          title="複製當天日期（格式：年月日農曆日期星期）"
        >
          <Copy className="w-3.5 h-3.5 text-[#8E3A24]" />
          <span>複製當天日期</span>
        </button>

        <button
          id="goToTodayBtn"
          onClick={onGoToToday}
          className="min-h-[40px] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-95 text-[#FFF9EE] text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl transition shadow-2xs flex items-center gap-1.5 cursor-pointer border border-[#7E2416] whitespace-nowrap shrink-0"
          title="立即回到今天的月份與日曆"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#F6D07A]" />
          <span>回到今天</span>
        </button>
      </div>
    </div>
  );
};
