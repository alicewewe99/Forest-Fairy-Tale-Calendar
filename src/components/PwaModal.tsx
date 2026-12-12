import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Download, X, Check, Share2, Smartphone } from 'lucide-react';
import { FolkCorner, FolkDivider } from './FolkOrnaments';

interface PwaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
  isInstallable?: boolean;
  onInstallApp?: () => void;
}

export const PwaModal: React.FC<PwaModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
  isInstallable,
  onInstallApp,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [appUrl, setAppUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      let cleanUrl = window.location.origin + window.location.pathname;
      try {
        if (window.top && window.top !== window && window.top.location.href) {
          cleanUrl = window.top.location.origin + window.top.location.pathname;
        }
      } catch {
        // Expected inside cross-origin iframe
      }
      setAppUrl(cleanUrl);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && canvasRef.current && appUrl) {
      QRCode.toCanvas(canvasRef.current, appUrl, {
        width: 184,
        margin: 1,
        color: {
          dark: '#4A1E14',
          light: '#FFFDF8',
        },
      }).catch((err) => {
        console.error('QR Code generation error:', err);
      });
    }
  }, [isOpen, appUrl]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (!appUrl) return;
    navigator.clipboard?.writeText(appUrl);
    setCopied(true);
    onShowToast('已複製 PWA 網址！');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQrImage = () => {
    if (!canvasRef.current) return;
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'squirrel-panda-calendar-qrcode.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onShowToast('已下載 QR Code 圖片！');
    } catch {
      onShowToast('下載圖片失敗，請長按 QR Code 儲存圖片');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="folk-paper-card relative rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border-2 border-[#B83B28] text-[#382015] text-center max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <FolkCorner position="tl" className="absolute top-1.5 left-1.5 opacity-80" />
        <FolkCorner position="tr" className="absolute top-1.5 right-1.5 opacity-80" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#F3E2C3] hover:bg-[#E7CE9F] text-[#4A2213] flex items-center justify-center transition cursor-pointer z-10"
          aria-label="關閉"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Folk Gouache App Icon Showcase */}
        <div className="flex flex-col items-center gap-2 pt-1 pb-3">
          <div className="w-20 h-20 rounded-[22px] overflow-hidden border-2 border-[#C88F4B] shadow-md bg-[#FFFDF8]">
            <img
              src="/apple-touch-icon.png?v=3"
              alt="花栗鼠與貓熊童話月曆桌面圖示預覽"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="font-folk-display font-black text-lg text-[#4A1E14]">
              安裝至手機與電腦桌面
            </h3>
            <p className="text-xs text-[#7A4A30] mt-0.5">
              花栗鼠月曆 · 民俗圖案水粉童話桌面圖示
            </p>
          </div>
        </div>

        <FolkDivider className="mb-3.5" />

        {/* QR Code Framed in Warm Ochre */}
        <div className="flex flex-col items-center">
          <div className="p-3 bg-[#FFFDF8] folk-dashed-frame rounded-2xl flex flex-col items-center">
            <canvas ref={canvasRef} className="w-[184px] h-[184px] rounded-lg" />
            <span className="text-[11px] text-[#7A4A30] font-bold mt-1.5">
              手機相機掃碼即可直接開啟
            </span>
          </div>

          <button
            id="downloadQrBtn"
            type="button"
            onClick={handleDownloadQrImage}
            className="w-full mt-3 min-h-[42px] bg-[#556B4E] hover:bg-[#44573E] active:scale-[0.98] text-[#FFF9EE] text-xs sm:text-sm font-bold py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>下載 QR Code 圖片</span>
          </button>

          {/* Editable URL Input */}
          <div className="w-full mt-3.5 text-left">
            <label htmlFor="pwaUrlInput" className="text-xs font-bold text-[#5A2D19] block mb-1">
              PWA 獨立網址（可依部署網址自行微調）
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="pwaUrlInput"
                type="text"
                value={appUrl}
                onChange={(e) => setAppUrl(e.target.value)}
                className="w-full text-xs bg-[#FFFDF8] border border-[#CFA268] rounded-xl px-2.5 py-2 font-mono text-[#382015] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B28]"
              />
              <button
                id="copyPwaUrlBtn"
                type="button"
                onClick={handleCopy}
                className="min-h-[36px] bg-[#7A3021] hover:bg-[#5F2317] active:scale-95 text-[#FFF9EE] px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '已複製' : '複製'}</span>
              </button>
            </div>
          </div>

          {isInstallable && (
            <button
              id="modalInstallAppBtn"
              type="button"
              onClick={onInstallApp}
              className="w-full mt-3 min-h-[44px] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-[0.98] text-[#FFF9EE] py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>立即一鍵安裝到主畫面</span>
            </button>
          )}

          {/* Install Guides */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4 text-left">
            <div className="bg-[#F8EAD2] border border-[#D8B074] rounded-xl p-3">
              <div className="font-bold text-xs text-[#6B2B1E] mb-1.5">
                iPhone / iPad（Safari）
              </div>
              <ol className="text-[11px] text-[#4E2D1B] space-y-1 pl-4 list-decimal leading-relaxed">
                <li>用 Safari 瀏覽器打開網址</li>
                <li>點底部中央的 <Share2 className="w-3 h-3 inline text-[#B83B28]" /> <strong>分享</strong></li>
                <li>選擇<strong>「加入主畫面」</strong></li>
                <li>點右上角<strong>「新增」</strong>完成</li>
              </ol>
            </div>

            <div className="bg-[#EEF3EA] border border-[#B9C9B2] rounded-xl p-3">
              <div className="font-bold text-xs text-[#3C5638] mb-1.5">
                Android（Chrome）
              </div>
              <ol className="text-[11px] text-[#354930] space-y-1 pl-4 list-decimal leading-relaxed">
                <li>用 Chrome 瀏覽器打開網址</li>
                <li>點右上角 <strong>「⋮」</strong> 選單</li>
                <li>點<strong>「加到主畫面」</strong>或安裝</li>
                <li>確認後桌面即出現童話圖示</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
