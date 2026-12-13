import React, { useState, useRef } from 'react';
import { X, Download, Upload, Copy, Check } from 'lucide-react';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  customStamps: Record<string, string[]>;
  customNotes: Record<string, string>;
  customShortMemos?: Record<string, string>;
  onImportStamps: (stamps: Record<string, string[]>) => void;
  onImportNotes: (notes: Record<string, string>) => void;
  onImportShortMemos?: (memos: Record<string, string>) => void;
  onShowToast: (msg: string) => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  customStamps,
  customNotes,
  customShortMemos = {},
  onImportStamps,
  onImportNotes,
  onImportShortMemos,
  onShowToast,
}) => {
  const [pasteData, setPasteData] = useState('');
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const buildPayload = () =>
    JSON.stringify(
      {
        app: '花栗鼠與貓熊童話月曆',
        exportedAt: new Date().toISOString(),
        stamps: customStamps,
        notes: customNotes,
        shortMemos: customShortMemos,
      },
      null,
      2
    );

  const handleDownloadJson = () => {
    const blob = new Blob([buildPayload()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `squirrel-panda-calendar-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast('已匯出月曆備份檔！');
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(buildPayload());
    setCopied(true);
    onShowToast('已複製備份代碼！');
    setTimeout(() => setCopied(false), 2000);
  };

  const applyImportedJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.stamps && typeof parsed.stamps === 'object') {
          onImportStamps(parsed.stamps);
        }
        if (parsed.notes && typeof parsed.notes === 'object') {
          onImportNotes(parsed.notes);
        }
        if (parsed.shortMemos && typeof parsed.shortMemos === 'object' && onImportShortMemos) {
          onImportShortMemos(parsed.shortMemos);
        }
        onShowToast('已成功還原印章、簡短備忘與筆記！');
        setPasteData('');
        onClose();
        return;
      }
      onShowToast('備份格式不正確，請確認 JSON 內容');
    } catch {
      onShowToast('解析失敗，請貼上完整的 JSON 備份代碼');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        applyImportedJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="folk-paper-card rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl text-[#382015] space-y-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4CBA4] pb-3">
          <div>
            <h3 className="font-folk-display font-bold text-lg text-[#4A1E14]">
              行事曆備份與同步
            </h3>
            <p className="text-xs text-[#7A4A30]">
              匯出或還原所有日期印章與備忘筆記
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#7A4A30] hover:text-[#382015] p-1.5 rounded-xl hover:bg-[#F3E2C3] transition cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownloadJson}
            className="min-h-[42px] bg-[#556B4E] hover:bg-[#44573E] text-[#FFF9EE] text-xs sm:text-sm font-bold py-2 px-3.5 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>下載備份檔 (.json)</span>
          </button>
          <button
            type="button"
            onClick={handleCopyJson}
            className="min-h-[42px] bg-[#F6E4C1] hover:bg-[#EED29E] text-[#4A2213] border border-[#C88F4B] text-xs sm:text-sm font-bold py-2 px-3.5 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#445C3E]" /> : <Copy className="w-4 h-4 text-[#B83B28]" />}
            <span>{copied ? '已複製代碼' : '複製備份代碼'}</span>
          </button>
        </div>

        <div className="pt-3 border-t border-[#E4CBA4] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#4A2213]">從備份還原</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-bold text-[#7A3021] hover:text-[#B83B28] underline underline-offset-4 flex items-center gap-1 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>選擇 JSON 檔案</span>
            </button>
          </div>
          <textarea
            value={pasteData}
            onChange={(e) => setPasteData(e.target.value)}
            rows={4}
            placeholder="或直接在此貼上先前複製的 JSON 備份代碼..."
            className="w-full bg-[#FFFDF8] border border-[#CFA268] rounded-xl p-2.5 text-xs font-mono text-[#382015] placeholder:text-[#9A6F50] outline-none focus-visible:ring-2 focus-visible:ring-[#B83B28]/25 resize-none"
          />
          <button
            type="button"
            disabled={!pasteData.trim()}
            onClick={() => applyImportedJson(pasteData)}
            className="w-full min-h-[40px] bg-[#B83B28] hover:bg-[#9B2F1F] disabled:opacity-45 disabled:cursor-not-allowed text-[#FFF9EE] text-xs sm:text-sm font-bold py-2 px-4 rounded-xl transition cursor-pointer"
          >
            套用貼上的備份代碼
          </button>
        </div>
      </div>
    </div>
  );
};
