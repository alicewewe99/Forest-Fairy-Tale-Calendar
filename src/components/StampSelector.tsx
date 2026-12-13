import React from 'react';
import { Eraser, Stamp } from 'lucide-react';

export interface StampItem {
  id: string;
  emoji: string;
  name: string;
}

export const AVAILABLE_STAMPS: StampItem[] = [
  { id: '🌰', emoji: '🌰', name: '橡果' },
  { id: '🎂', emoji: '🎂', name: '蛋糕' },
  { id: '🐼', emoji: '🐼', name: '貓熊' },
  { id: '🐹', emoji: '🐹', name: '花栗鼠' },
  { id: '💼', emoji: '💼', name: '公事' },
  { id: '❤️', emoji: '❤️', name: '愛心' },
  { id: '🍎', emoji: '🍎', name: '蘋果' },
  { id: '🥬', emoji: '🥬', name: '青菜' },
  { id: '🥐', emoji: '🥐', name: '可頌' },
  { id: '🍀', emoji: '🍀', name: '幸運草' },
  { id: '🌹', emoji: '🌹', name: '玫瑰' },
  { id: '☀️', emoji: '☀️', name: '太陽' },
  { id: '⭐', emoji: '⭐', name: '星星' },
  { id: '💉', emoji: '💉', name: '看診' },
  { id: '💊', emoji: '💊', name: '用藥' },
  { id: '☕️', emoji: '☕️', name: '咖啡' },
  { id: '🍵', emoji: '🍵', name: '熱茶' },
  { id: '✈️', emoji: '✈️', name: '旅行' },
  { id: '🎈', emoji: '🎈', name: '聚會' },
  { id: '🎁', emoji: '🎁', name: '禮物' },
  { id: '💰', emoji: '💰', name: '記帳' },
  { id: '🌧️', emoji: '🌧️', name: '雨天' },
  { id: '📚', emoji: '📚', name: '學習' },
];

interface StampSelectorProps {
  selectedStamp: string;
  onSelectStamp: (stamp: string) => void;
  onOpenNotesFolder?: () => void;
  notesCount?: number;
}

export const StampSelector: React.FC<StampSelectorProps> = ({
  selectedStamp,
  onSelectStamp,
  onOpenNotesFolder,
  notesCount = 0,
}) => {
  const row1Stamps = AVAILABLE_STAMPS.slice(0, 9);
  const row2Stamps = AVAILABLE_STAMPS.slice(9);

  return (
    <div className="folk-ochre-panel rounded-2xl p-2.5 sm:p-3.5">
      <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
        <div className="text-xs sm:text-sm font-bold text-[#4A2213] flex items-center gap-1.5">
          {selectedStamp === 'NOTE' ? (
            <>
              <span className="text-base leading-none">📝</span>
              <span className="text-[#9E1B32]">筆記模式：點擊月曆任意日期即可新增或編輯筆記</span>
            </>
          ) : selectedStamp === 'CLEAR' ? (
            <>
              <Eraser className="w-4 h-4 text-[#B83B28]" />
              <span className="text-[#B83B28]">橡皮擦模式：點擊月曆日期即可擦除該日所有印章</span>
            </>
          ) : (
            <>
              <Stamp className="w-4 h-4 text-[#B83B28]" />
              <span className="font-folk-display tracking-wide">特殊標記印章</span>
              <span className="text-xs font-normal text-[#73452C] hidden sm:inline">
                · 選取後直接點擊日期蓋印
              </span>
            </>
          )}
        </div>
        <div className="text-[11px] text-[#7A4A30] hidden md:block">
          每日最多可蓋印 3 枚標記
        </div>
      </div>

      {/* 2-Row Stamps Display with synchronized horizontal scroll (preserved per user request) */}
      <div className="overflow-x-auto pb-1 no-scrollbar" id="stampSelectorScroll">
        <div className="flex flex-col gap-1.5 min-w-max">
          {/* Row 1: Clear button at the very front, Note controls & Common Stamps */}
          <div className="flex items-center gap-1.5" id="stampSelectorRow1">
            <button
              id="stampBtn-CLEAR"
              onClick={() => onSelectStamp('CLEAR')}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95 flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 ${
                selectedStamp === 'CLEAR'
                  ? 'bg-[#B83B28] border-2 border-[#7A1F12] text-[#FFF9EE] shadow-xs'
                  : 'bg-[#EAD3AD] border border-[#B57F42] text-[#472112] hover:bg-[#E1C392]'
              }`}
              title="切換清除模式，點擊日期即可擦除該日所有印章"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>清除圖示</span>
            </button>

            <button
              id="stampBtn-NOTE"
              onClick={() => onSelectStamp('NOTE')}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95 flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 ${
                selectedStamp === 'NOTE'
                  ? 'bg-[#B83B28] border-2 border-[#7A1F12] text-[#FFF9EE] shadow-xs'
                  : 'bg-[#FFF5D9] border border-[#D49A42] text-[#5C3415] hover:bg-[#FCEAC0]'
              }`}
              title="切換筆記模式，點擊月曆日期即可撰寫/查看備忘筆記"
            >
              <span className="text-base leading-none">📝</span>
              <span>寫筆記</span>
            </button>

            {onOpenNotesFolder && (
              <button
                id="stampBtn-FOLDER"
                type="button"
                onClick={onOpenNotesFolder}
                className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition active:scale-95 flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0 bg-[#FFFDF8] border border-[#B87F43] text-[#4A2213] hover:bg-[#FAF0DC]"
                title="開啟備忘筆記資料夾，統一瀏覽所有筆記"
              >
                <span className="text-base leading-none">📁</span>
                <span>筆記資料夾</span>
                {notesCount > 0 && (
                  <span className="text-[11px] font-black text-[#B83B28] tabular-nums">
                    ({notesCount})
                  </span>
                )}
              </button>
            )}

            {row1Stamps.map((s) => {
              const isActive = selectedStamp === s.id;
              return (
                <button
                  key={s.id}
                  id={`stampBtn-${s.name}`}
                  onClick={() => onSelectStamp(s.id)}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs sm:text-sm transition active:scale-95 flex items-center gap-1 font-bold whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#7A3021] border-2 border-[#4F1C12] text-[#FFF8EC] shadow-xs'
                      : 'bg-[#FFFDF8] border border-[#CFA268] text-[#4A2213] hover:bg-[#FCF2DE]'
                  }`}
                >
                  <span className="text-base leading-none">{s.emoji}</span>
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Nature & Storybook Stamps */}
          <div className="flex items-center gap-1.5" id="stampSelectorRow2">
            {row2Stamps.map((s) => {
              const isActive = selectedStamp === s.id;
              return (
                <button
                  key={s.id}
                  id={`stampBtn-${s.name}`}
                  onClick={() => onSelectStamp(s.id)}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs sm:text-sm transition active:scale-95 flex items-center gap-1 font-bold whitespace-nowrap cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-[#7A3021] border-2 border-[#4F1C12] text-[#FFF8EC] shadow-xs'
                      : 'bg-[#FFFDF8] border border-[#CFA268] text-[#4A2213] hover:bg-[#FCF2DE]'
                  }`}
                >
                  <span className="text-base leading-none">{s.emoji}</span>
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
