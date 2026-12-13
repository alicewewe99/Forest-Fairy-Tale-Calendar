import React, { useState } from 'react';
import { X, Folder, Search, Plus, ArrowUpDown } from 'lucide-react';
import { formatDateKey, getLunarText, getHolidayInfo } from '../data/calendarData';

interface NotesFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentYear: number;
  currentMonth: number;
  customNotes: Record<string, string>;
  customShortMemos?: Record<string, string>;
  customStamps: Record<string, string[]>;
  onOpenNote: (dateKey: string) => void;
}

export const NotesFolderModal: React.FC<NotesFolderModalProps> = ({
  isOpen,
  onClose,
  currentYear,
  currentMonth,
  customNotes,
  customShortMemos = {},
  customStamps,
  onOpenNote,
}) => {
  const [filterScope, setFilterScope] = useState<'month' | 'all'>('month');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  if (!isOpen) return null;

  const weekDays = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];

  const allDateKeys = Array.from(
    new Set([...Object.keys(customNotes), ...Object.keys(customShortMemos)])
  );

  const allNotesList = allDateKeys
    .map((dateKey) => ({
      dateKey,
      text: (customNotes[dateKey] || '').trim(),
      shortMemo: (customShortMemos[dateKey] || '').trim(),
    }))
    .filter((entry) => entry.text.length > 0 || entry.shortMemo.length > 0)
    .map(({ dateKey, text, shortMemo }) => {
      const [yStr, mStr, dStr] = dateKey.split('-');
      const y = parseInt(yStr, 10);
      const m = parseInt(mStr, 10) - 1;
      const d = parseInt(dStr, 10);
      const dateObj = new Date(y, m, d);
      const dayOfWeek = isNaN(dateObj.getTime()) ? 0 : dateObj.getDay();
      const { holiday, isOff } = getHolidayInfo(y, m, d, dayOfWeek);
      const lunarText = getLunarText(y, m, d);
      const stamps = customStamps[dateKey] || [];
      return {
        dateKey,
        year: y,
        month: m,
        day: d,
        weekDay: weekDays[dayOfWeek],
        holidayName: holiday?.name,
        isOff,
        lunarText,
        text,
        shortMemo,
        stamps,
      };
    });

  const filteredNotes = allNotesList
    .filter((item) => {
      if (filterScope === 'month' && (item.year !== currentYear || item.month !== currentMonth)) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.text.toLowerCase().includes(q) ||
          item.shortMemo.toLowerCase().includes(q) ||
          item.dateKey.includes(q) ||
          Boolean(item.holidayName?.toLowerCase().includes(q)) ||
          item.lunarText.toLowerCase().includes(q) ||
          item.stamps.some((s) => s.includes(q))
        );
      }
      return true;
    })
    .sort((a, b) => (sortOrder === 'asc' ? a.dateKey.localeCompare(b.dateKey) : b.dateKey.localeCompare(a.dateKey)));

  const monthCount = allNotesList.filter(
    (item) => item.year === currentYear && item.month === currentMonth
  ).length;
  const totalCount = allNotesList.length;

  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const handleCardClick = (dateKey: string) => {
    onClose();
    onOpenNote(dateKey);
  };

  const handleWriteToday = () => {
    onClose();
    onOpenNote(todayKey);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="folk-paper-card rounded-3xl max-w-2xl w-full p-4 sm:p-6 shadow-2xl text-[#382015] max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4CBA4] pb-3 mb-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F6E4C1] border border-[#C98E4B] flex items-center justify-center">
              <Folder className="w-5 h-5 text-[#B83B28]" />
            </div>
            <div>
              <h3 className="font-folk-display font-bold text-base sm:text-lg text-[#4A1E14] leading-tight">
                備忘筆記資料夾
              </h3>
              <p className="text-xs text-[#7A4A30] mt-0.5 tabular-nums">
                總計 {totalCount} 則筆記 · 統一收納行程、公事與看診提醒
              </p>
            </div>
          </div>
          <button
            id="closeNotesFolderBtn"
            type="button"
            onClick={onClose}
            className="text-[#7A4A30] hover:text-[#382015] p-1.5 rounded-xl hover:bg-[#F3E2C3] transition cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search */}
        <div className="space-y-2.5 mb-3 shrink-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1 bg-[#F3E2C3] p-1 rounded-xl border border-[#D8B074]">
              <button
                type="button"
                id="notesFolderTabMonth"
                onClick={() => setFilterScope('month')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer tabular-nums ${
                  filterScope === 'month'
                    ? 'bg-[#B83B28] text-[#FFF9EE]'
                    : 'text-[#5A2D19] hover:bg-[#FAF0DB]'
                }`}
              >
                {currentYear}年{currentMonth + 1}月 ({monthCount})
              </button>
              <button
                type="button"
                id="notesFolderTabAll"
                onClick={() => setFilterScope('all')}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer tabular-nums ${
                  filterScope === 'all'
                    ? 'bg-[#B83B28] text-[#FFF9EE]'
                    : 'text-[#5A2D19] hover:bg-[#FAF0DB]'
                }`}
              >
                所有筆記 ({totalCount})
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                className="min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-bold bg-[#FFFDF8] hover:bg-[#F6E4C1] border border-[#CFA268] text-[#4A2213] flex items-center gap-1 transition cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-[#B83B28]" />
                <span>{sortOrder === 'asc' ? '日期順序' : '最新在前'}</span>
              </button>
              <button
                type="button"
                id="notesFolderWriteTodayBtn"
                onClick={handleWriteToday}
                className="min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold bg-[#F6E4C1] hover:bg-[#EED29E] text-[#4A2213] border border-[#C88F4B] flex items-center gap-1 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#B83B28]" />
                <span>寫今日筆記</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#8E5B3A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="notesFolderSearchInput"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋筆記內容、公事、看診、節日或日期..."
              className="w-full bg-[#FFFDF8] border border-[#CFA268] focus:border-[#B83B28] focus-visible:ring-2 focus-visible:ring-[#B83B28]/20 rounded-xl pl-9 pr-8 py-2 text-xs text-[#382015] placeholder:text-[#9A6F50] outline-none transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E5B3A] hover:text-[#382015] p-0.5 cursor-pointer"
                aria-label="清除搜尋"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Notes List */}
        <div className="flex-grow overflow-y-auto pr-1">
          {filteredNotes.length === 0 ? (
            <div className="folk-dashed-frame py-12 px-4 text-center text-xs text-[#7A4A30] bg-[#FFFDF8]/75 rounded-2xl flex flex-col items-center gap-2">
              <p className="font-folk-display font-bold text-sm text-[#4A2213]">
                {searchQuery ? '沒有符合搜尋條件的筆記' : '目前尚無日期筆記'}
              </p>
              <p className="text-[11px] text-[#8E5B3A] max-w-xs">
                點選「寫今日筆記」或切換至「寫筆記」模式後點擊日曆任意日期即可新增。
              </p>
              <button
                type="button"
                onClick={handleWriteToday}
                className="mt-2 min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-bold text-[#FFF9EE] bg-[#B83B28] hover:bg-[#9B2F1F] transition cursor-pointer"
              >
                記錄第一則筆記
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredNotes.map((item) => (
                <button
                  type="button"
                  key={item.dateKey}
                  id={`folderNoteCard-${item.dateKey}`}
                  onClick={() => handleCardClick(item.dateKey)}
                  className="text-left bg-[#FFFDF8] hover:bg-[#FCF2E2] border border-[#DFC295] hover:border-[#C48945] rounded-2xl p-3.5 transition cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1 text-xs">
                      <span className="font-bold text-[#4A2213] tabular-nums">
                        {item.year}年{item.month + 1}月{item.day}日{' '}
                        <span className={item.isOff ? 'text-[#9E1B32]' : 'text-[#7A4A30]'}>
                          ({item.weekDay})
                        </span>
                      </span>
                      {item.stamps.length > 0 && (
                        <span className="text-xs tracking-wide">{item.stamps.join('')}</span>
                      )}
                    </div>
                    {item.shortMemo && (
                      <div className="px-2 py-1 rounded-lg bg-[#FFF3D6] border border-[#D5A35D]/75 text-xs font-bold text-[#4A2213] truncate">
                        📌 {item.shortMemo}
                      </div>
                    )}
                    {item.text && (
                      <p className="text-xs text-[#382015] line-clamp-3 whitespace-pre-line leading-relaxed">
                        {item.text}
                      </p>
                    )}
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#ECD8B6] flex items-center justify-between text-[11px] text-[#7D4F35]">
                    <span>
                      農曆 {item.lunarText}
                      {item.holidayName ? ` · ${item.holidayName}` : ''}
                    </span>
                    <span className="text-[#B83B28] font-bold group-hover:underline">編輯</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-3 pt-2.5 border-t border-[#E4CBA4] flex items-center justify-between text-xs text-[#7A4A30] shrink-0">
          <span className="tabular-nums">
            顯示 <strong className="text-[#4A2213]">{filteredNotes.length}</strong> 則筆記
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-4 py-1.5 rounded-xl font-bold text-[#4A2213] bg-[#F3E2C3] hover:bg-[#E7CE9F] border border-[#CFA268] transition cursor-pointer"
          >
            關閉
          </button>
        </div>
      </div>
    </div>
  );
};
