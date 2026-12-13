import React, { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import { getFullLunarInfo, getHolidayInfo, getLunarText } from '../data/calendarData';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  dateKey: string | null;
  initialNote: string;
  initialShortMemo?: string;
  onSaveNote: (dateKey: string, noteText: string) => void;
  onSaveShortMemo?: (dateKey: string, shortText: string) => void;
  onDeleteNote: (dateKey: string) => void;
  stamps?: string[];
  onToggleStamp?: (dateKey: string, stamp: string) => void;
}

const QUICK_TAGS = [
  { label: '💼 工作公事', text: '【工作公事】' },
  { label: '💉 醫院看診', text: '【醫院看診】' },
  { label: '🎂 聚餐慶生', text: '【聚餐慶生】' },
  { label: '✈️ 旅遊出發', text: '【旅遊出發】' },
  { label: '⚠️ 重要待辦', text: '【重要待辦】' },
  { label: '💊 健康提醒', text: '【健康提醒】' },
];

export const NoteModal: React.FC<NoteModalProps> = ({
  isOpen,
  onClose,
  dateKey,
  initialNote,
  initialShortMemo = '',
  onSaveNote,
  onSaveShortMemo,
  onDeleteNote,
  stamps = [],
  onToggleStamp,
}) => {
  const [noteText, setNoteText] = useState(initialNote);
  const [shortMemoText, setShortMemoText] = useState(initialShortMemo);

  useEffect(() => {
    setNoteText(initialNote);
    setShortMemoText(initialShortMemo);
  }, [initialNote, initialShortMemo, dateKey, isOpen]);

  if (!isOpen || !dateKey) return null;

  const [yStr, mStr, dStr] = dateKey.split('-');
  const y = parseInt(yStr, 10);
  const m = parseInt(mStr, 10) - 1;
  const d = parseInt(dStr, 10);
  const dateObj = new Date(y, m, d);
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const weekDayName = weekDays[dateObj.getDay()];

  const lunarInfo = getFullLunarInfo(y, m, d);
  const { holiday, isOff } = getHolidayInfo(y, m, d, dateObj.getDay());
  const cellSubtext = getLunarText(y, m, d);

  const handleSave = () => {
    if (onSaveShortMemo) {
      onSaveShortMemo(dateKey, shortMemoText.trim());
    }
    onSaveNote(dateKey, noteText.trim());
    onClose();
  };

  const handleDelete = () => {
    if (onSaveShortMemo) {
      onSaveShortMemo(dateKey, '');
    }
    onDeleteNote(dateKey);
    onClose();
  };

  const handleAddTag = (tagText: string) => {
    if (!noteText.includes(tagText)) {
      setNoteText((prev) => (prev ? `${tagText} ${prev}` : `${tagText} `));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="folk-paper-card rounded-3xl max-w-lg w-full p-4 sm:p-6 shadow-2xl text-[#382015] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#E4CBA4] pb-3 mb-3.5">
          <div>
            <h3 className="font-folk-display font-bold text-base sm:text-lg text-[#4A1E14] tabular-nums">
              {y}年{m + 1}月{d}日 {weekDayName}
            </h3>
            <p className="text-xs text-[#7A4A30] mt-0.5">
              農曆 {lunarInfo.monthName}{lunarInfo.dayName}
              {lunarInfo.jieQi ? ` · ${lunarInfo.jieQi}` : ''}
              {isOff ? ` · ${holiday?.name || '休假日'}` : ''}
              {cellSubtext && cellSubtext !== lunarInfo.dayName && cellSubtext !== lunarInfo.jieQi && cellSubtext !== holiday?.name
                ? ` · ${cellSubtext}`
                : ''}
            </p>
          </div>
          <button
            id="closeNoteModalBtn"
            type="button"
            onClick={onClose}
            className="text-[#7A4A30] hover:text-[#382015] p-1.5 rounded-xl hover:bg-[#F3E2C3] transition cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick stamp toggles */}
        <div className="mb-3.5 bg-[#F7E8CC] px-3 py-2 rounded-xl border border-[#D8B074] flex items-center justify-between gap-2 flex-wrap text-xs">
          <div className="text-[#4A2213] font-bold">
            此日印章：{stamps.length > 0 ? <span className="tracking-wider">{stamps.join(' ')}</span> : <span className="font-normal text-[#7D4F35]">尚無</span>}
          </div>
          {onToggleStamp && (
            <div className="flex items-center gap-1 flex-wrap">
              <span className="text-[11px] text-[#7A4A30] mr-0.5">快速蓋印</span>
              {['🌰', '🐼', '🐹', '💼', '💉', '🎂', '❤️', '🍀'].map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onToggleStamp(dateKey, emoji)}
                  className={`px-2 py-1 rounded-lg text-xs border transition cursor-pointer ${
                    stamps.includes(emoji)
                      ? 'bg-[#B83B28] text-[#FFF9EE] border-[#7E2416]'
                      : 'bg-[#FFFDF8] border-[#CFA268] hover:bg-[#F3E2C3]'
                  }`}
                  title={`切換 ${emoji} 印章`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Short Daily Memo Input */}
        <div className="mb-3.5">
          <label
            htmlFor="modalShortMemoInput"
            className="text-xs font-bold text-[#5A2D19] mb-1.5 flex items-center justify-between"
          >
            <span>當日簡短備忘錄（直接顯示於月曆格內）</span>
            <span className="text-[11px] font-normal text-[#7D4F35] tabular-nums">{shortMemoText.length}/32 字</span>
          </label>
          <input
            id="modalShortMemoInput"
            type="text"
            maxLength={32}
            value={shortMemoText}
            onChange={(e) => setShortMemoText(e.target.value)}
            placeholder="例：15:00 牙醫、記得買菜、帶傘..."
            className="w-full min-h-[40px] bg-[#FFFDF8] border border-[#C88F4B] focus:border-[#B83B28] focus-visible:ring-2 focus-visible:ring-[#B83B28]/20 rounded-xl px-3 py-2 text-sm text-[#382015] placeholder:text-[#9A6F50] outline-none transition"
          />
        </div>

        {/* Quick Tag Templates */}
        <div className="mb-3">
          <div className="text-xs text-[#6B4028] font-bold mb-1.5">快捷分類</div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {QUICK_TAGS.map((t, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleAddTag(t.text)}
                className="text-xs px-2.5 py-1 rounded-lg bg-[#FFFDF8] border border-[#CFA268] text-[#4A2213] hover:bg-[#F6E4C1] transition cursor-pointer font-medium active:scale-95"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Textarea */}
        <div>
          <label
            htmlFor="noteContentTextarea"
            className="text-xs font-bold text-[#5A2D19] mb-1.5 flex items-center justify-between"
          >
            <span>詳細筆記內容（儲存後日曆會顯示 📝）</span>
            <span className="text-[11px] font-normal text-[#7D4F35] tabular-nums">{noteText.length} 字</span>
          </label>
          <textarea
            id="noteContentTextarea"
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            rows={4}
            placeholder="輸入此日的重要待辦、出差行程、看診或生活小記..."
            className="w-full bg-[#FFFDF8] border border-[#C88F4B] focus:border-[#B83B28] focus-visible:ring-2 focus-visible:ring-[#B83B28]/20 rounded-2xl p-3 text-sm text-[#382015] placeholder:text-[#9A6F50] outline-none transition resize-none leading-relaxed"
          />
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t border-[#E4CBA4] flex items-center justify-between gap-2">
          <div>
            {(initialNote || initialShortMemo) && (
              <button
                id="deleteNoteBtn"
                type="button"
                onClick={handleDelete}
                className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold text-[#9E1B32] bg-[#FAD4D8]/70 hover:bg-[#FAD4D8] border border-[#E295A0] transition flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>刪除</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              id="cancelNoteBtn"
              type="button"
              onClick={onClose}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#4A2213] bg-[#F3E2C3] hover:bg-[#E7CE9F] border border-[#CFA268] transition cursor-pointer"
            >
              取消
            </button>
            <button
              id="saveNoteBtn"
              type="button"
              onClick={handleSave}
              className="min-h-[38px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-[#FFF9EE] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-95 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>儲存內容</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
