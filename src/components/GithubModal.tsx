import React from 'react';
import { X, Copy } from 'lucide-react';

interface GithubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const GithubModal: React.FC<GithubModalProps> = ({ isOpen, onClose, onShowToast }) => {
  if (!isOpen) return null;

  const buildCmd = 'npm install && npm run build';

  const handleCopyCmd = () => {
    navigator.clipboard?.writeText(buildCmd);
    onShowToast('已複製建置指令！');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="folk-paper-card rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl text-[#382015] space-y-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E4CBA4] pb-3">
          <div>
            <h3 className="font-folk-display font-bold text-lg text-[#4A1E14]">GitHub Pages 部署說明</h3>
            <p className="text-xs text-[#7A4A30]">將花栗鼠與貓熊童話月曆發佈成個人專屬網址</p>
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

        <ol className="text-xs text-[#4A2A1A] space-y-2 pl-4 list-decimal leading-relaxed">
          <li>匯出或推送本專案原始碼至您的 GitHub 儲存庫。</li>
          <li>在儲存庫開啟 <strong>Settings → Pages</strong>，來源選擇 GitHub Actions 或靜態輸出目錄。</li>
          <li>執行以下建置指令即可產生完整 PWA 靜態檔案（含水粉童話桌面圖示）：</li>
        </ol>

        <div className="flex items-center justify-between gap-2 bg-[#4A1E14] text-[#FFF7E8] px-3 py-2.5 rounded-xl text-xs font-mono">
          <code className="truncate">{buildCmd}</code>
          <button
            type="button"
            onClick={handleCopyCmd}
            className="text-[#F5D284] hover:text-white shrink-0 flex items-center gap-1 cursor-pointer font-sans font-bold"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>複製</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[40px] bg-[#F3E2C3] hover:bg-[#E7CE9F] text-[#4A2213] border border-[#CFA268] text-xs sm:text-sm font-bold py-2 rounded-xl transition cursor-pointer"
        >
          知道了
        </button>
      </div>
    </div>
  );
};
