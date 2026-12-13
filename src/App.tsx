import { useState, useEffect } from 'react';
import { Folder, PenLine } from 'lucide-react';
import { Header } from './components/Header';
import { TodayBar } from './components/TodayBar';
import { MonthSelector } from './components/MonthSelector';
import { StampSelector } from './components/StampSelector';
import { CalendarGrid } from './components/CalendarGrid';
import { NotesFolderModal } from './components/NotesFolderModal';
import { NoteModal } from './components/NoteModal';
import { OracleSection } from './components/OracleSection';
import { GithubModal } from './components/GithubModal';
import { PwaModal } from './components/PwaModal';
import { SyncModal } from './components/SyncModal';
import { Toast } from './components/Toast';
import { FolkDivider } from './components/FolkOrnaments';
import folkHeroBanner from './assets/images/folk_hero_banner_1797052649648.jpg';
import { getFullLunarInfo } from './data/calendarData';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function App() {
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [currentMonth, setCurrentMonth] = useState<number>(0);
  const [selectedStamp, setSelectedStamp] = useState<string>('🌰');
  const [customStamps, setCustomStamps] = useState<Record<string, string[]>>({});
  const [customNotes, setCustomNotes] = useState<Record<string, string>>({});
  const [customShortMemos, setCustomShortMemos] = useState<Record<string, string>>({});
  const [noteModalDate, setNoteModalDate] = useState<string | null>(null);
  const [isNotesFolderOpen, setIsNotesFolderOpen] = useState(false);

  // Modals
  const [isGithubOpen, setIsGithubOpen] = useState(false);
  const [isPwaOpen, setIsPwaOpen] = useState(false);
  const [isSyncOpen, setIsSyncOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // PWA Prompt
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2500);
  };

  useEffect(() => {
    try {
      const storedStamps = localStorage.getItem('squirrel_cal_stamps');
      if (storedStamps) setCustomStamps(JSON.parse(storedStamps));
    } catch {
      // ignore storage access issues
    }

    try {
      const storedNotes = localStorage.getItem('squirrel_cal_notes');
      if (storedNotes) setCustomNotes(JSON.parse(storedNotes));
    } catch {
      // ignore storage access issues
    }

    try {
      const storedShortMemos = localStorage.getItem('squirrel_cal_short_memos');
      if (storedShortMemos) setCustomShortMemos(JSON.parse(storedShortMemos));
    } catch {
      // ignore storage access issues
    }

    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    setCurrentYear(y >= 2026 && y <= 2033 ? y : 2026);
    setCurrentMonth(m);

    const handlePrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handlePrompt);
    return () => window.removeEventListener('beforeinstallprompt', handlePrompt);
  }, []);

  const saveStamps = (newStamps: Record<string, string[]>) => {
    setCustomStamps(newStamps);
    try {
      localStorage.setItem('squirrel_cal_stamps', JSON.stringify(newStamps));
    } catch {
      // ignore quota error
    }
  };

  const saveNotes = (newNotes: Record<string, string>) => {
    setCustomNotes(newNotes);
    try {
      localStorage.setItem('squirrel_cal_notes', JSON.stringify(newNotes));
    } catch {
      // ignore quota error
    }
  };

  const saveShortMemos = (newMemos: Record<string, string>) => {
    setCustomShortMemos(newMemos);
    try {
      localStorage.setItem('squirrel_cal_short_memos', JSON.stringify(newMemos));
    } catch {
      // ignore quota error
    }
  };

  const handleCellClick = (dateKey: string) => {
    if (selectedStamp === 'NOTE') {
      setNoteModalDate(dateKey);
      return;
    }

    const updated = { ...customStamps };
    const currentList = updated[dateKey] ? [...updated[dateKey]] : [];

    if (selectedStamp === 'CLEAR') {
      delete updated[dateKey];
      saveStamps(updated);
      showToast(`已清除 ${dateKey} 印章`);
      return;
    }

    if (currentList.includes(selectedStamp)) {
      const filtered = currentList.filter((s) => s !== selectedStamp);
      if (filtered.length > 0) updated[dateKey] = filtered;
      else delete updated[dateKey];
      saveStamps(updated);
      showToast(`已取消 ${dateKey} 的 ${selectedStamp} 印章`);
    } else {
      if (currentList.length >= 3) currentList.shift();
      currentList.push(selectedStamp);
      updated[dateKey] = currentList;
      saveStamps(updated);
      showToast(`已標記 ${selectedStamp} 至 ${dateKey}`);
    }
  };

  const handleOpenNote = (dateKey: string) => setNoteModalDate(dateKey);

  const handleSaveNote = (dateKey: string, noteText: string) => {
    const updated = { ...customNotes };
    if (noteText.trim()) {
      updated[dateKey] = noteText.trim();
      showToast(`已儲存 ${dateKey} 筆記 📝`);
    } else {
      delete updated[dateKey];
      showToast(`已清空 ${dateKey} 筆記`);
    }
    saveNotes(updated);
  };

  const handleDeleteNote = (dateKey: string) => {
    const updated = { ...customNotes };
    delete updated[dateKey];
    saveNotes(updated);
    showToast(`已刪除 ${dateKey} 筆記`);
  };

  const handleSaveShortMemo = (dateKey: string, memoText: string) => {
    const updated = { ...customShortMemos };
    const trimmed = memoText.trim();
    if (trimmed) {
      updated[dateKey] = trimmed;
      showToast(`已更新 ${dateKey} 簡短備忘錄`);
    } else {
      delete updated[dateKey];
      showToast(`已清除 ${dateKey} 簡短備忘錄`);
    }
    saveShortMemos(updated);
  };

  const handleToggleStampForDate = (dateKey: string, stamp: string) => {
    const updated = { ...customStamps };
    const currentList = updated[dateKey] ? [...updated[dateKey]] : [];
    if (currentList.includes(stamp)) {
      const filtered = currentList.filter((s) => s !== stamp);
      if (filtered.length > 0) updated[dateKey] = filtered;
      else delete updated[dateKey];
      saveStamps(updated);
      showToast(`已取消 ${dateKey} 的 ${stamp} 印章`);
    } else {
      if (currentList.length >= 3) currentList.shift();
      currentList.push(stamp);
      updated[dateKey] = currentList;
      saveStamps(updated);
      showToast(`已為 ${dateKey} 蓋上 ${stamp} 印章`);
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      if (currentYear > 2026) {
        setCurrentMonth(11);
        setCurrentYear((y) => y - 1);
      }
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      if (currentYear < 2033) {
        setCurrentMonth(0);
        setCurrentYear((y) => y + 1);
      }
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleGoToToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    setCurrentYear(y >= 2026 && y <= 2033 ? y : 2026);
    setCurrentMonth(m);
    showToast('已翻至當前月份');
  };

  const handleCopyToday = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = now.getDate();
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const w = weekDays[now.getDay()];
    const lunarInfo = getFullLunarInfo(y, m, d);

    const str = `${y}年${m + 1}月${d}日 農曆${lunarInfo.monthName}${lunarInfo.dayName}${lunarInfo.jieQi ? ` (${lunarInfo.jieQi})` : ''} ${w}`;
    navigator.clipboard.writeText(str);
    showToast(`已複製今日：${str}`);
  };

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('感謝安裝花栗鼠與貓熊童話月曆！');
      setInstallPrompt(null);
    }
  };

  const currentMonthPrefix = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;
  const allSavedDateKeys = Array.from(
    new Set([...Object.keys(customNotes), ...Object.keys(customShortMemos)])
  ).filter(
    (k) =>
      (typeof customNotes[k] === 'string' && customNotes[k].trim().length > 0) ||
      (typeof customShortMemos[k] === 'string' && customShortMemos[k].trim().length > 0)
  );
  const notesCountThisMonth = allSavedDateKeys.filter((k) =>
    k.startsWith(currentMonthPrefix)
  ).length;
  const totalNotesCount = allSavedDateKeys.length;

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className="min-h-screen flex flex-col text-[#382015]">
      {/* Compact Sticky Header */}
      <Header
        onOpenGithub={() => setIsGithubOpen(true)}
        onOpenPwa={() => setIsPwaOpen(true)}
        onOpenSync={() => setIsSyncOpen(true)}
        onOpenNotesFolder={() => setIsNotesFolderOpen(true)}
        notesCount={totalNotesCount}
        isInstallable={!!installPrompt}
        onInstallApp={handleInstallApp}
      />

      {/* Main Open Almanac Container */}
      <main className="max-w-5xl w-full mx-auto px-2.5 py-3 sm:px-5 sm:py-5 flex-grow flex flex-col space-y-3.5 sm:space-y-4">
        {/* Folk Pattern Gouache Tale Illustrated Storybook Banner */}
        <figure className="folk-paper-card rounded-3xl overflow-hidden p-1.5 sm:p-2">
          <div className="w-full h-36 sm:h-52 md:h-60 rounded-2xl overflow-hidden bg-[#F3E2C3]">
            <img
              src={folkHeroBanner}
              alt="花栗鼠與貓熊在暖紅罌粟、赭黃萬壽菊與橡果花叢中伴著小月曆共享熱茶的民俗水粉童話插畫"
              className="w-full h-full object-cover object-[50%_54%]"
              referrerPolicy="no-referrer"
            />
          </div>
        </figure>

        {/* Today Preview & Daily Short Memo Bar */}
        <TodayBar
          customShortMemos={customShortMemos}
          onSaveShortMemo={handleSaveShortMemo}
          onCopyToday={handleCopyToday}
          onGoToToday={handleGoToToday}
        />

        {/* Month Selector */}
        <MonthSelector
          currentYear={currentYear}
          currentMonth={currentMonth}
          onYearChange={setCurrentYear}
          onMonthChange={setCurrentMonth}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
        />

        {/* Invariant 42-Cell Calendar Grid */}
        <CalendarGrid
          currentYear={currentYear}
          currentMonth={currentMonth}
          customStamps={customStamps}
          customNotes={customNotes}
          customShortMemos={customShortMemos}
          selectedStamp={selectedStamp}
          onCellClick={handleCellClick}
          onOpenNote={handleOpenNote}
          onOpenNotesFolder={() => setIsNotesFolderOpen(true)}
        />

        {/* 2-Row Stamp Selector below calendar (Clear button at the very front) */}
        <StampSelector
          selectedStamp={selectedStamp}
          onSelectStamp={setSelectedStamp}
          onOpenNotesFolder={() => setIsNotesFolderOpen(true)}
          notesCount={totalNotesCount}
        />

        {/* Unified Notes Folder Entry Bar */}
        <div className="folk-paper-card rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            id="mainNotesFolderLinkBtn"
            onClick={() => setIsNotesFolderOpen(true)}
            className="flex items-center gap-3 text-left group cursor-pointer min-w-0"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F6E4C1] border border-[#C98E4B] flex items-center justify-center shrink-0 group-hover:bg-[#EED29E] transition-colors">
              <Folder className="w-5 h-5 text-[#B83B28]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-folk-display font-bold text-sm sm:text-base text-[#3E1F12] group-hover:text-[#B83B28] transition-colors">
                  備忘筆記資料夾
                </span>
                <span className="text-xs text-[#7D4930] tabular-nums">
                  · 本月 {notesCountThisMonth} 則 · 累計 {totalNotesCount} 則
                </span>
              </div>
              <p className="text-xs text-[#7A4E36] hidden sm:block truncate">
                所有日期備忘、公事與看診筆記統一收納於此，點擊即可瀏覽與搜尋
              </p>
            </div>
          </button>

          <button
            type="button"
            id="mainWriteTodayNoteLinkBtn"
            onClick={() => handleOpenNote(todayKey)}
            className="min-h-[40px] text-xs sm:text-sm px-3.5 py-1.5 rounded-xl bg-[#F6E4C1] hover:bg-[#EED29E] text-[#4A2213] font-bold border border-[#C88F4B] flex items-center gap-1.5 transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <PenLine className="w-3.5 h-3.5 text-[#B83B28]" />
            <span>寫今日筆記</span>
          </button>
        </div>

        <FolkDivider className="py-1.5" />

        {/* 8 Oracle Card Systems */}
        <OracleSection />
      </main>

      {/* Quiet Storybook Footer */}
      <footer className="mt-8 border-t border-[#CFA268] bg-[#EFE0C6]/85 backdrop-blur-2xs py-5 px-4 text-center text-xs text-[#6B4028]">
        <div className="max-w-md mx-auto space-y-1.5">
          <FolkDivider />
          <p className="font-folk-display font-bold text-sm text-[#4A2213] pt-1">
            花栗鼠與貓熊童話月曆 · 2026–2033
          </p>
          <p className="text-[11px] text-[#7D4E34]">
            休假日粉紅底紅字標記 · 國定假期參照行政院人事行政總處最新標準 · 願您日日平安暖心
          </p>
        </div>
      </footer>

      {/* Modals */}
      <GithubModal isOpen={isGithubOpen} onClose={() => setIsGithubOpen(false)} onShowToast={showToast} />
      <PwaModal
        isOpen={isPwaOpen}
        onClose={() => setIsPwaOpen(false)}
        onShowToast={showToast}
        isInstallable={!!installPrompt}
        onInstallApp={handleInstallApp}
      />
      <SyncModal
        isOpen={isSyncOpen}
        onClose={() => setIsSyncOpen(false)}
        customStamps={customStamps}
        customNotes={customNotes}
        customShortMemos={customShortMemos}
        onImportStamps={saveStamps}
        onImportNotes={saveNotes}
        onImportShortMemos={saveShortMemos}
        onShowToast={showToast}
      />
      <NoteModal
        isOpen={noteModalDate !== null}
        onClose={() => setNoteModalDate(null)}
        dateKey={noteModalDate}
        initialNote={noteModalDate ? customNotes[noteModalDate] || '' : ''}
        initialShortMemo={noteModalDate ? customShortMemos[noteModalDate] || '' : ''}
        onSaveNote={handleSaveNote}
        onSaveShortMemo={handleSaveShortMemo}
        onDeleteNote={handleDeleteNote}
        stamps={noteModalDate ? customStamps[noteModalDate] || [] : []}
        onToggleStamp={handleToggleStampForDate}
      />
      <NotesFolderModal
        isOpen={isNotesFolderOpen}
        onClose={() => setIsNotesFolderOpen(false)}
        currentYear={currentYear}
        currentMonth={currentMonth}
        customNotes={customNotes}
        customShortMemos={customShortMemos}
        customStamps={customStamps}
        onOpenNote={handleOpenNote}
      />
      <Toast message={toastMsg} />
    </div>
  );
}
