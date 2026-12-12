import React, { useState } from 'react';
import { Sparkles, Check, Copy, X } from 'lucide-react';
import { LOVE_POEM_CARDS, LOVE_STORY_CARDS, NUWA_BLESSING_INFO } from '../data/loveOraclePoemData';
import { LovePoemCard, LoveStoryCard } from '../types';
import { FolkDivider } from './FolkOrnaments';

type StageType = 'all' | 'single' | 'ambiguous' | 'dating' | 'married' | 'reunion';

const STAGE_OPTIONS: { id: StageType; label: string; icon: string }[] = [
  { id: 'all', label: '全部階段', icon: '🌟' },
  { id: 'single', label: '單身祈緣', icon: '💖' },
  { id: 'ambiguous', label: '曖昧心意', icon: '🌸' },
  { id: 'dating', label: '戀愛交往', icon: '💑' },
  { id: 'married', label: '婚姻白首', icon: '💍' },
  { id: 'reunion', label: '復合重圓', icon: '🕊️' },
];

export const LovePoemSection: React.FC = () => {
  const [poemResult, setPoemResult] = useState<LovePoemCard | null>(null);
  const [storyResult, setStoryResult] = useState<LoveStoryCard | null>(null);
  const [stage, setStage] = useState<StageType>('all');
  const [showTalismanModal, setShowTalismanModal] = useState(false);
  const [copiedTalisman, setCopiedTalisman] = useState(false);

  const drawPoem = () => {
    setPoemResult(LOVE_POEM_CARDS[Math.floor(Math.random() * LOVE_POEM_CARDS.length)]);
  };

  const drawStory = () => {
    setStoryResult(LOVE_STORY_CARDS[Math.floor(Math.random() * LOVE_STORY_CARDS.length)]);
  };

  const drawCombo = () => {
    setPoemResult(LOVE_POEM_CARDS[Math.floor(Math.random() * LOVE_POEM_CARDS.length)]);
    setStoryResult(LOVE_STORY_CARDS[Math.floor(Math.random() * LOVE_STORY_CARDS.length)]);
  };

  const handleCopyTalisman = () => {
    const text = `【秦芸殿 女媧娘娘 愛情加持符】\n天作之合 · 永結同心 · 遇見正緣 · 琴瑟和鳴\n拜請女媧娘娘護佑，為所有遇見愛情課題的人賜福消災，隨身攜帶吸引好愛情能量接近！`;
    navigator.clipboard?.writeText(text);
    setCopiedTalisman(true);
    setTimeout(() => setCopiedTalisman(false), 2500);
  };

  const stageRows: { key: keyof LovePoemCard['stageAdvice']; label: string; icon: string; span?: boolean }[] = [
    { key: 'single', label: '單身階段', icon: '💖' },
    { key: 'ambiguous', label: '曖昧階段', icon: '🌸' },
    { key: 'dating', label: '交往階段', icon: '💑' },
    { key: 'married', label: '結婚白首', icon: '💍' },
    { key: 'reunion', label: '復合重圓', icon: '🕊️', span: true },
  ];

  return (
    <div className="space-y-4 pt-2" id="lovePoemOracleSanctuary">
      {/* Intro block harmonized with warm madder-crimson & parchment gouache palette */}
      <div className="bg-[#FDF1EB] border border-[#DDA398] rounded-2xl p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-bold text-[#9E2A2B]">
              全台首副愛情專屬籤詩 · 拜請 女媧娘娘 護佑加持
            </div>
            <h3 className="font-folk-display text-base sm:text-lg font-bold text-[#4D1719]">
              【佛化人生】愛情籤詩卡
            </h3>
            <p className="text-xs text-[#6B2D26] leading-relaxed">
              精選 <strong>32 首經典古詩</strong> 與 <strong>30 張愛情故事牌卡</strong>，為單身、曖昧、交往、結婚或復合等不同階段的感情疑惑提供明晰指引。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTalismanModal(true)}
            className="shrink-0 min-h-[38px] bg-[#9E2A2B] hover:bg-[#7F1F20] text-[#FFF8EC] text-xs font-bold px-3 py-1.5 rounded-xl transition active:scale-95 flex items-center gap-1.5 cursor-pointer border border-[#E6B055]/50 whitespace-nowrap"
          >
            <span>🏮</span>
            <span>愛情加持符</span>
          </button>
        </div>
        <div className="mt-2.5 pt-2 border-t border-[#E6BCB3] text-[11px] text-[#7D352B] flex flex-wrap items-center justify-between gap-1">
          <span>秦芸殿奉祀女媧娘娘慈悲護持，誠心祈求必獲天作之合良緣</span>
          <span className="font-medium text-[#9E2A2B]">隨身請領加持符 · 凝聚正向桃花能量</span>
        </div>
      </div>

      {/* Stage Filter */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-[#5E3420]">
          選擇目前的感情課題階段（指引將自動醒目標示）
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {STAGE_OPTIONS.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStage(st.id)}
              className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1 shrink-0 ${
                stage === st.id
                  ? 'bg-[#7A2322] text-[#FFF8EC] shadow-2xs'
                  : 'bg-[#F8EAD4] border border-[#D8B27C] text-[#532919] hover:bg-[#F2DCBA]'
              }`}
            >
              <span>{st.icon}</span>
              <span>{st.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Draw Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          type="button"
          onClick={drawPoem}
          className="min-h-[44px] bg-[#9E2A2B] hover:bg-[#822021] active:scale-[0.98] text-[#FFF9EE] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer border border-[#6E1A1B]"
        >
          <span>🌸</span>
          <span>抽愛情古詩籤 (32首)</span>
        </button>

        <button
          type="button"
          onClick={drawStory}
          className="min-h-[44px] bg-[#7A4424] hover:bg-[#62351A] active:scale-[0.98] text-[#FFF9EE] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer border border-[#542D16]"
        >
          <span>💌</span>
          <span>抽愛情故事牌 (30張)</span>
        </button>

        <button
          type="button"
          onClick={drawCombo}
          className="min-h-[44px] bg-[#C47C24] hover:bg-[#A8671A] active:scale-[0.98] text-[#FFF9EE] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer border border-[#8E5614]"
        >
          <Sparkles className="w-4 h-4" />
          <span>籤詩＋故事 綜合求指引</span>
        </button>
      </div>

      {/* Results */}
      {!poemResult && !storyResult ? (
        <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1.5">
          <div className="text-3xl">🏮</div>
          <p className="font-folk-display font-bold text-sm sm:text-base text-[#4A1E17]">
            心中默念對象姓名或目前的感情疑惑
          </p>
          <p className="text-xs text-[#7D4B32] max-w-md mx-auto leading-relaxed">
            點選上方按鈕，恭請女媧娘娘護佑，抽取專屬的經典愛情古詩籤或情境故事牌卡。
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {poemResult && (
            <div className="bg-[#FFFDF8] border border-[#CFA064] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E7CFA8] text-xs">
                <div className="text-[#8E2A23] font-bold tabular-nums">
                  第 {poemResult.id} 籤 · {poemResult.dynasty} · {poemResult.author}
                </div>
                <div className="text-[#6E442A] font-medium">
                  核心寓意：{poemResult.coreMeaning}
                </div>
              </div>

              <div className="text-center py-4 px-3 bg-[#FCF2E4] border border-[#E4C598] rounded-xl">
                <h4 className="font-folk-display text-lg sm:text-xl font-black text-[#4D1719] tracking-wider mb-2.5">
                  {poemResult.title}
                </h4>
                <div className="font-folk-display space-y-1.5 text-sm sm:text-base text-[#382015] font-semibold leading-relaxed">
                  {poemResult.poem.map((line, idx) => (
                    <div key={idx}>{line}</div>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[#54301D] leading-relaxed space-y-1">
                <div className="font-bold text-[#7A3021]">經典詩韻與典故</div>
                <p>{poemResult.allusion}</p>
              </div>

              <FolkDivider />

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-[#4A2213]">各階段感情指引</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {stageRows.map((row) => {
                    const isFocused = stage === row.key;
                    return (
                      <div
                        key={row.key}
                        className={`p-3 rounded-xl border transition ${row.span ? 'sm:col-span-2' : ''} ${
                          isFocused
                            ? 'bg-[#FDF0EB] border-[#B83B28] ring-2 ring-[#B83B28]/20'
                            : 'bg-[#FAF3E6]/65 border-[#E5CCA6]'
                        }`}
                      >
                        <div className="font-bold text-[#5A2219] flex items-center justify-between mb-1">
                          <span>{row.icon} {row.label}</span>
                          {isFocused && (
                            <span className="text-[11px] font-bold text-[#B83B28]">當前焦點</span>
                          )}
                        </div>
                        <p className="text-[#452819] leading-relaxed">
                          {poemResult.stageAdvice[row.key]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E7CFA8] text-xs text-[#7D2421] leading-relaxed">
                <strong>女媧娘娘祝福：</strong>{poemResult.blessing}
              </div>
            </div>
          )}

          {storyResult && (
            <div className="bg-[#FFFDF8] border border-[#DDA398] rounded-2xl p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EBC7BE] text-xs">
                <span className="font-bold text-[#8E2A23] tabular-nums">
                  愛情故事牌卡 · 第 {storyResult.id} 張
                </span>
                <span className="text-[#7A3F32] font-medium">主題：{storyResult.theme}</span>
              </div>

              <h4 className="font-folk-display text-center text-base sm:text-lg font-bold text-[#4D1719]">
                {storyResult.title}
              </h4>

              <p className="text-xs sm:text-sm text-[#4A251B] leading-relaxed bg-[#FDF1EB] p-3.5 rounded-xl border border-[#EBC7BE]">
                {storyResult.story}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                <div className="space-y-1">
                  <div className="font-bold text-[#7A4424]">愛情心靈啟發</div>
                  <p className="text-[#4C2E1D] leading-relaxed">{storyResult.insight}</p>
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-[#445C3E]">戀愛錦囊建言</div>
                  <p className="text-[#354930] leading-relaxed">{storyResult.advice}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Nuwa Talisman Banner */}
      <div className="bg-gradient-to-r from-[#7B1F1E] via-[#942925] to-[#6D1B1A] text-[#FFF7E8] rounded-2xl p-4 border border-[#E6B055] flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-center sm:text-left space-y-0.5">
          <div className="text-[11px] text-[#F5D284] font-medium">秦芸殿良緣正契</div>
          <h4 className="font-folk-display text-sm sm:text-base font-bold tracking-wide">
            女媧娘娘 愛情加持符
          </h4>
          <p className="text-xs text-[#FCE7D9] leading-relaxed">
            隨身攜帶吸引好愛情能量接近，誠心祈求必獲天作之合。
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowTalismanModal(true)}
            className="min-h-[38px] bg-[#F6E2BC] hover:bg-[#EED096] text-[#4C1E14] text-xs font-bold px-3.5 py-2 rounded-xl transition active:scale-95 cursor-pointer whitespace-nowrap"
          >
            檢視加持符
          </button>
          <button
            type="button"
            onClick={handleCopyTalisman}
            className="min-h-[38px] bg-[#D69635] hover:bg-[#BE8228] text-[#2F160C] text-xs font-bold px-3.5 py-2 rounded-xl transition active:scale-95 flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            {copiedTalisman ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedTalisman ? '已隨身加持' : '隨身加持'}</span>
          </button>
        </div>
      </div>

      {/* Talisman Modal */}
      {showTalismanModal && (
        <div
          className="fixed inset-0 z-50 bg-[#2A140C]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          onClick={() => setShowTalismanModal(false)}
        >
          <div
            className="folk-paper-card border-2 border-[#B83B28] rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowTalismanModal(false)}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#F3E2C3] hover:bg-[#E8CE9F] text-[#4A2213] flex items-center justify-center cursor-pointer"
              aria-label="關閉"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-3.5">
              <div>
                <div className="text-xs font-bold text-[#9E2A2B]">秦芸殿 · 恭請 女媧娘娘</div>
                <h3 className="font-folk-display text-lg font-black text-[#4D1719] mt-0.5">
                  愛情加持符
                </h3>
              </div>

              <div className="bg-gradient-to-b from-[#9E2A2B] via-[#7F1E1E] to-[#5F1515] border-2 border-[#E6B055] text-[#FFF7E8] rounded-2xl p-4 font-folk-display">
                <div className="border border-[#E6B055]/70 rounded-xl p-4 space-y-2.5">
                  <div className="text-[11px] tracking-[0.2em] text-[#F4CA6C] font-sans font-bold">
                    敕令天作之合
                  </div>
                  <div className="text-2xl font-black tracking-[0.18em] text-[#FFF7E8]">
                    有情人終成眷屬
                  </div>
                  <div className="text-sm tracking-widest text-[#F4CA6C]">
                    琴瑟和鳴 · 永結同心
                  </div>
                  <p className="text-xs text-[#FCE7D9] leading-relaxed font-sans pt-1">
                    拜請女媧娘娘護佑祈福<br />
                    破除情障 · 吸引正向良緣<br />
                    得遇相知佳偶 · 白首不相離
                  </p>
                  <div className="pt-2.5 border-t border-[#E6B055]/40 text-[11px] text-[#F4CA6C] font-sans">
                    <span className="border border-[#F4CA6C] px-2 py-0.5 rounded-xs font-bold">
                      女媧娘娘姻緣真印
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#54301D] text-left leading-relaxed bg-[#F7E8CC] p-3 rounded-xl border border-[#D8B074]">
                {NUWA_BLESSING_INFO.prayerGuide}
              </p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyTalisman}
                  className="flex-1 min-h-[42px] bg-[#B83B28] hover:bg-[#9B2F1F] text-[#FFF9EE] text-xs sm:text-sm font-bold py-2 px-4 rounded-xl transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedTalisman ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedTalisman ? '已複製符令祝福' : '隨身請領加持祝福'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowTalismanModal(false)}
                  className="min-h-[42px] bg-[#F3E2C3] hover:bg-[#E7CE9F] text-[#4A2213] text-xs sm:text-sm font-bold py-2 px-4 rounded-xl transition cursor-pointer"
                >
                  關閉
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
