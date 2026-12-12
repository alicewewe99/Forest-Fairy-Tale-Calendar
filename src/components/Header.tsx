import React from 'react';
import { Package, Smartphone, RefreshCw, Download, Folder } from 'lucide-react';

interface HeaderProps {
  onOpenGithub: () => void;
  onOpenPwa: () => void;
  onOpenSync: () => void;
  onOpenNotesFolder?: () => void;
  notesCount?: number;
  isInstallable?: boolean;
  onInstallApp?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGithub,
  onOpenPwa,
  onOpenSync,
  onOpenNotesFolder,
  notesCount = 0,
  isInstallable,
  onInstallApp,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#66261B] via-[#7A3021] to-[#66261B] text-[#FFF7E8] shadow-md select-none">
      <div className="max-w-5xl mx-auto px-2.5 py-1.5 sm:px-4 flex items-center justify-between gap-2">
        {/* Compact Sticky Brand Lockup */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FFFBF2] border border-[#E6B055] flex items-center justify-center shadow-xs overflow-hidden shrink-0">
            <img
              src="/apple-touch-icon.png?v=3"
              alt="花栗鼠與貓熊童話月曆"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="font-folk-display font-bold text-sm sm:text-base tracking-wide leading-none truncate text-[#FFF7E8]">
            花栗鼠與貓熊童話月曆
          </h1>
          <span className="text-[11px] text-[#F1CFA0] hidden lg:inline shrink-0 leading-none tabular-nums">
            · 2026–2033
          </span>
        </div>

        {/* Compact Action Shortcuts */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {onOpenNotesFolder && (
            <button
              id="headerOpenNotesFolderBtn"
              onClick={onOpenNotesFolder}
              className="bg-[#F6E2BC] hover:bg-[#F0D194] text-[#4C2213] text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer border border-[#D89F4C] whitespace-nowrap shrink-0"
              title="開啟筆記資料夾"
            >
              <Folder className="w-3.5 h-3.5 text-[#B83B28]" />
              <span className="hidden sm:inline">筆記</span>資料夾
              {notesCount > 0 && (
                <span className="text-[10px] font-black text-[#B83B28] tabular-nums">
                  ({notesCount})
                </span>
              )}
            </button>
          )}

          <button
            id="openSyncModalBtn"
            onClick={onOpenSync}
            className="bg-[#556B4E] hover:bg-[#44573E] text-[#FFF9EE] text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer border border-[#7E9676]/50 whitespace-nowrap shrink-0"
            title="行事曆匯出與匯入"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">行事曆</span>同步
          </button>

          {isInstallable && (
            <button
              id="installAppBtn"
              onClick={onInstallApp}
              className="bg-[#D69635] hover:bg-[#BD8026] text-[#2F170D] text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
              title="安裝至本機桌面"
            >
              <Download className="w-3 h-3" />
              <span>App</span>
            </button>
          )}

          <button
            id="openPwaModalBtn"
            onClick={onOpenPwa}
            className="bg-[#B83B28] hover:bg-[#9B2F1F] text-[#FFF9EE] text-[11px] sm:text-xs px-2 py-1 rounded-lg font-bold flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer border border-[#E6B055]/45 whitespace-nowrap shrink-0"
            title="手機桌面PWA"
          >
            <Smartphone className="w-3 h-3" />
            <span className="hidden md:inline">PWA</span>
          </button>

          <button
            id="openGithubModalBtn"
            onClick={onOpenGithub}
            className="bg-[#4E2318] hover:bg-[#3C1A11] text-[#F7E3C3] text-[11px] sm:text-xs px-2 py-1 rounded-lg font-bold flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer border border-[#C98E4B]/45 whitespace-nowrap shrink-0"
            title="查看部署教學"
          >
            <Package className="w-3 h-3" />
            <span className="hidden md:inline">GitHub</span>
          </button>
        </div>
      </div>
      <div className="folk-header-stitch w-full" aria-hidden="true" />
    </header>
  );
};
