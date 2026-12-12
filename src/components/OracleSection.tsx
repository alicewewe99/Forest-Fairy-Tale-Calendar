import React, { useState } from 'react';
import { Shuffle, ChevronDown, ChevronUp } from 'lucide-react';
import {
  RAINBOW_CARDS,
  TEMPLE_LOTS,
  ANGEL_CARDS,
  GOOD_GOD_CARDS,
  MOON_ORACLE_CARDS,
  LOVE_BOOK_ANSWERS,
  YES_NO_ORACLES,
} from '../data/oracleData';
import {
  RainbowCard,
  TempleLot,
  AngelCard,
  GoodGodCard,
  MoonOracleCard,
  LoveBookAnswer,
  YesNoOracle,
} from '../types';
import { LovePoemSection } from './LovePoemSection';
import folkOracleBanner from '../assets/images/folk_oracle_banner_1797052650203.jpg';

type OracleTab = 'lovePoem' | 'rainbow' | 'temple' | 'angel' | 'goodGod' | 'moon' | 'loveBook' | 'yesNo';

const ORACLE_TABS: { id: OracleTab; label: string }[] = [
  { id: 'lovePoem', label: '💖【佛化人生】愛情籤詩卡' },
  { id: 'rainbow', label: '🌈 彩虹卡' },
  { id: 'temple', label: '🏮 鎮海宮靈籤' },
  { id: 'angel', label: '👼 浪漫天使卡' },
  { id: 'goodGod', label: '🙏 台灣好神卡' },
  { id: 'moon', label: '🌙 月相神諭卡' },
  { id: 'loveBook', label: '📖 愛的解答之書' },
  { id: 'yesNo', label: '⚖️ YES / NO 指引' },
];

export const OracleSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<OracleTab>('rainbow');
  const [rainbowResult, setRainbowResult] = useState<{ card: RainbowCard; quote: string } | null>(null);
  const [templeResult, setTempleResult] = useState<TempleLot | null>(null);
  const [angelResult, setAngelResult] = useState<AngelCard | null>(null);
  const [goodGodResult, setGoodGodResult] = useState<GoodGodCard | null>(null);
  const [moonResult, setMoonResult] = useState<MoonOracleCard | null>(null);
  const [loveBookResult, setLoveBookResult] = useState<LoveBookAnswer | null>(null);
  const [yesNoResult, setYesNoResult] = useState<YesNoOracle | null>(null);
  const [showChakraGuide, setShowChakraGuide] = useState(false);

  const pickRandom = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];

  const drawRainbow = () => {
    const card = pickRandom(Object.values(RAINBOW_CARDS));
    const quote = pickRandom(card.quotes);
    setRainbowResult({ card, quote });
  };

  return (
    <section className="folk-paper-card rounded-3xl overflow-hidden" id="oracleSanctuary">
      {/* Illustrated Folk Pattern Gouache Tale Banner */}
      <div className="relative h-36 sm:h-48 w-full overflow-hidden bg-[#6E231D]">
        <img
          src={folkOracleBanner}
          alt="花栗鼠提著暖紅燈籠與貓熊在彎月花拱下欣賞神諭卡的水粉童話插畫"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3E130F]/85 via-[#3E130F]/25 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 px-4 py-3 sm:px-6 sm:py-4 text-[#FFF7E8]">
          <div className="text-[11px] sm:text-xs text-[#F5D284] font-medium">
            八大心靈指引體系 · 含【佛化人生】愛情籤詩卡
          </div>
          <h2 className="font-folk-display text-lg sm:text-2xl font-black tracking-wide leading-tight mt-0.5">
            每日心靈占卜與神諭殿堂
          </h2>
        </div>
      </div>

      <div className="p-3.5 sm:p-5 space-y-3.5">
        <p className="text-xs text-[#73452C]">
          靜心默念心中的疑惑或今日祈願，切換下方牌卡並點選抽取，接收屬於此刻的溫柔提醒。
        </p>

        {/* Tabs Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#E4CBA4] no-scrollbar" id="oracleTabsBar">
          {ORACLE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tabBtn-${tab.id}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-[#B83B28] text-[#FFF9EE] shadow-2xs border border-[#7E2416]'
                    : 'bg-[#F5E3C2] text-[#4E2514] border border-[#D8B074] hover:bg-[#ECD2A2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 0. 【佛化人生】愛情籤詩卡 */}
        {activeTab === 'lovePoem' && <LovePoemSection />}

        {/* 1. 彩虹卡 */}
        {activeTab === 'rainbow' && (
          <div className="space-y-3.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#73452C]">七脈輪肯定話語與色彩能量平衡</span>
              <button
                type="button"
                onClick={() => setShowChakraGuide((v) => !v)}
                className="text-[#8E3220] font-bold flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>{showChakraGuide ? '收起' : '查看'}七脈輪色彩對照</span>
                {showChakraGuide ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showChakraGuide && (
              <div className="bg-[#F8EAD2] border border-[#D8B074] rounded-2xl p-3.5 text-xs text-[#432314] grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.values(RAINBOW_CARDS).map((c) => (
                  <div key={c.id} className="leading-relaxed">
                    <strong>{c.colorName}</strong>：{c.meaning}
                  </div>
                ))}
              </div>
            )}

            {rainbowResult ? (
              <div
                className="rounded-2xl p-5 sm:p-6 text-[#FFFDF8] shadow-sm space-y-3 border border-white/25"
                style={{ background: rainbowResult.card.gradient }}
              >
                <div className="text-xs font-medium opacity-90">{rainbowResult.card.chakra}</div>
                <div className="font-folk-display text-lg sm:text-xl font-bold">{rainbowResult.card.colorName}</div>
                <blockquote className="font-folk-display text-base sm:text-lg font-bold leading-relaxed bg-black/15 p-4 rounded-xl">
                  「{rainbowResult.quote}」
                </blockquote>
                <div className="text-xs opacity-95 pt-2 border-t border-white/20 space-y-0.5 leading-relaxed">
                  <div>{rainbowResult.card.meaning}</div>
                  <div className="opacity-85">{rainbowResult.card.imbalance}</div>
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">🌈</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">抽取今日彩虹肯定句</p>
                <p className="text-xs text-[#7D4B32]">讓最適合此刻身心頻率的色彩與暖語陪伴今天</p>
              </div>
            )}

            <button
              type="button"
              onClick={drawRainbow}
              className="w-full min-h-[44px] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{rainbowResult ? '再抽一張彩虹卡' : '抽取彩虹卡'}</span>
            </button>
          </div>
        )}

        {/* 2. 鎮海宮靈籤 */}
        {activeTab === 'temple' && (
          <div className="space-y-3.5 pt-1">
            {templeResult ? (
              <div className="bg-[#FFFDF8] border border-[#CFA064] rounded-2xl p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E7CFA8] text-xs">
                  <span className="font-bold text-[#9E2A2B]">
                    東港鎮海宮靈籤 · {templeResult.title}（{templeResult.ganZhi}）· {templeResult.level}
                  </span>
                  <span className="text-[#6E442A]">典故：{templeResult.story}</span>
                </div>
                <div className="bg-[#FCF2E4] border border-[#E4C598] rounded-xl py-4 px-3 text-center font-folk-display text-base sm:text-lg font-bold text-[#382015] space-y-1.5 tracking-widest">
                  {templeResult.poem.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#4A2616] leading-relaxed">
                  <strong>籤意解說：</strong>{templeResult.meaning}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs pt-1">
                  <div className="bg-[#FAF3E6] p-3 rounded-xl border border-[#E5CCA6]">
                    <div className="font-bold text-[#9E2A2B] mb-1">感情姻緣</div>
                    <p className="text-[#4A2A1A] leading-relaxed">{templeResult.love}</p>
                  </div>
                  <div className="bg-[#FAF3E6] p-3 rounded-xl border border-[#E5CCA6]">
                    <div className="font-bold text-[#7A4424] mb-1">工作事業</div>
                    <p className="text-[#4A2A1A] leading-relaxed">{templeResult.career}</p>
                  </div>
                  <div className="bg-[#FAF3E6] p-3 rounded-xl border border-[#E5CCA6]">
                    <div className="font-bold text-[#445C3E] mb-1">身心健康</div>
                    <p className="text-[#4A2A1A] leading-relaxed">{templeResult.health}</p>
                  </div>
                </div>
                <div className="text-xs text-[#7A3021] pt-2 border-t border-[#E7CFA8]">
                  <strong>行動叮嚀：</strong>{templeResult.advice}
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">🏮</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">誠心默稟一事，恭求鎮海宮靈籤</p>
                <p className="text-xs text-[#7D4B32]">提供傳統六十甲子籤詩韻文、典故與愛情／事業／健康解析</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setTempleResult(pickRandom(TEMPLE_LOTS))}
              className="w-full min-h-[44px] bg-[#9E2A2B] hover:bg-[#822021] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{templeResult ? '重新求一支靈籤' : '虔誠求靈籤'}</span>
            </button>
          </div>
        )}

        {/* 3. 浪漫天使卡 */}
        {activeTab === 'angel' && (
          <div className="space-y-3.5 pt-1">
            {angelResult ? (
              <div className="bg-[#FDF1EB] border border-[#DDA398] rounded-2xl p-5 space-y-3 text-center">
                <div className="text-xs font-medium text-[#9E2A2B] tracking-wide">{angelResult.enTitle}</div>
                <h3 className="font-folk-display text-xl font-black text-[#4D1719]">{angelResult.title}</h3>
                <div className="text-xs text-[#7D4336] font-medium">{angelResult.keywords}</div>
                <p className="text-sm text-[#4A251B] leading-relaxed max-w-xl mx-auto pt-2">{angelResult.message}</p>
                <div className="text-xs text-[#6E2D24] bg-[#FFFDF8] border border-[#EBC7BE] rounded-xl p-3 max-w-xl mx-auto">
                  <strong>天使溫柔建議：</strong>{angelResult.advice}
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">👼</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">聆聽浪漫天使的愛之低語</p>
                <p className="text-xs text-[#7D4B32]">溫柔覺察情感動向、內在需求與相處節奏</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setAngelResult(pickRandom(ANGEL_CARDS))}
              className="w-full min-h-[44px] bg-[#B83B28] hover:bg-[#9B2F1F] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{angelResult ? '再抽一張天使卡' : '抽取浪漫天使卡'}</span>
            </button>
          </div>
        )}

        {/* 4. 台灣好神卡 */}
        {activeTab === 'goodGod' && (
          <div className="space-y-3.5 pt-1">
            {goodGodResult ? (
              <div className="bg-[#FCF2DF] border border-[#D49A46] rounded-2xl p-5 space-y-3 text-center">
                <div className="text-xs font-bold text-[#9E2A2B]">{goodGodResult.blessing}</div>
                <h3 className="font-folk-display text-xl font-black text-[#4A1E14]">{goodGodResult.deity}</h3>
                <div className="font-folk-display text-sm font-bold text-[#7A4424]">{goodGodResult.title}</div>
                <p className="text-sm text-[#3F2316] leading-relaxed max-w-xl mx-auto pt-1">{goodGodResult.message}</p>
                <div className="text-xs text-[#5E361E] bg-[#FFFDF8] border border-[#E0BE86] rounded-xl p-3 max-w-xl mx-auto">
                  {goodGodResult.luckyTip}
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">🙏</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">邀請今日守護好神送上祝福</p>
                <p className="text-xs text-[#7D4B32]">媽祖、月老、土地公、文昌、虎爺與女媧娘娘輪番打氣</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setGoodGodResult(pickRandom(GOOD_GOD_CARDS))}
              className="w-full min-h-[44px] bg-[#C47C24] hover:bg-[#A8671A] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{goodGodResult ? '再抽一張好神卡' : '抽取台灣好神卡'}</span>
            </button>
          </div>
        )}

        {/* 5. 月相神諭卡 */}
        {activeTab === 'moon' && (
          <div className="space-y-3.5 pt-1">
            {moonResult ? (
              <div className="bg-gradient-to-br from-[#4D1E22] via-[#662B26] to-[#3B191B] text-[#FFF7E8] border border-[#E6B055] rounded-2xl p-5 sm:p-6 text-center space-y-2.5">
                <div className="text-4xl">{moonResult.symbol}</div>
                <div className="text-xs text-[#F5D284] tracking-wide">{moonResult.enPhase}</div>
                <h3 className="font-folk-display text-xl font-black">{moonResult.phase}</h3>
                <p className="text-sm text-[#FDEEE1] leading-relaxed max-w-xl mx-auto pt-1">{moonResult.message}</p>
                <div className="text-xs text-[#F7DFBE] pt-2.5 border-t border-[#E6B055]/30 space-y-1 max-w-xl mx-auto">
                  <div><strong>月光指引：</strong>{moonResult.guidance}</div>
                  <div className="text-[#F5D284]">{moonResult.timing}</div>
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">🌙</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">感應此刻的月相節奏</p>
                <p className="text-xs text-[#7D4B32]">從盈虧圓缺中讀懂啟動、調整、收穫與休息的最佳時機</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMoonResult(pickRandom(MOON_ORACLE_CARDS))}
              className="w-full min-h-[44px] bg-[#6B2B1E] hover:bg-[#542016] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{moonResult ? '再抽一張月相卡' : '抽取月相神諭卡'}</span>
            </button>
          </div>
        )}

        {/* 6. 愛的解答之書 */}
        {activeTab === 'loveBook' && (
          <div className="space-y-3.5 pt-1">
            {loveBookResult ? (
              <div className="bg-[#FFFDF8] border border-[#CFA064] rounded-2xl p-6 text-center space-y-3">
                <div className="text-xs text-[#8E3A24] font-medium tabular-nums">第 {loveBookResult.id} 頁</div>
                <h3 className="font-folk-display text-lg sm:text-xl font-black text-[#4A1E14] leading-snug">
                  「{loveBookResult.answer}」
                </h3>
                <p className="text-xs sm:text-sm text-[#6E442A]">{loveBookResult.subtext}</p>
                <div className="text-xs text-[#445C3E] bg-[#EEF3EA] border border-[#B9C9B2] rounded-xl p-3 max-w-lg mx-auto">
                  <strong>今日小行動：</strong>{loveBookResult.action}
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">📖</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">閉眼默想問題十秒，翻開愛的解答之書</p>
                <p className="text-xs text-[#7D4B32]">獲得一句直指核心的溫柔回應與行動靈感</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setLoveBookResult(pickRandom(LOVE_BOOK_ANSWERS))}
              className="w-full min-h-[44px] bg-[#7A4424] hover:bg-[#62351A] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{loveBookResult ? '再翻一頁解答' : '翻開解答之書'}</span>
            </button>
          </div>
        )}

        {/* 7. YES / NO 指引 */}
        {activeTab === 'yesNo' && (
          <div className="space-y-3.5 pt-1">
            {yesNoResult ? (
              <div className="bg-[#FFFDF8] border border-[#CFA064] rounded-2xl p-6 text-center space-y-3">
                <div className={`inline-block font-folk-display text-lg sm:text-xl font-black px-6 py-2 rounded-xl border ${yesNoResult.color}`}>
                  {yesNoResult.label}
                </div>
                <p className="text-sm text-[#3F2316] leading-relaxed max-w-lg mx-auto">{yesNoResult.desc}</p>
                <div className="text-xs text-[#6E442A]">
                  <strong>貼心建議：</strong>{yesNoResult.advice}
                </div>
              </div>
            ) : (
              <div className="folk-dashed-frame bg-[#FFFDF8]/80 rounded-2xl py-10 px-4 text-center space-y-1">
                <div className="text-3xl">⚖️</div>
                <p className="font-folk-display font-bold text-sm text-[#4A2213]">默念一個是非題，抽取 YES / NO 指引</p>
                <p className="text-xs text-[#7D4B32]">幫糾結的瞬間點亮一盞清楚又溫暖的小燈</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setYesNoResult(pickRandom(YES_NO_ORACLES))}
              className="w-full min-h-[44px] bg-[#556B4E] hover:bg-[#44573E] active:scale-[0.99] text-[#FFF9EE] font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>{yesNoResult ? '重新抽取指引' : '抽取 YES / NO 指引'}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
