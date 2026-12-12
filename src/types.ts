export interface HolidayInfo {
  name: string;
  isNationalHoliday: boolean;
  isMakeUpWorkday?: boolean;
}

export interface FullLunarInfo {
  monthName: string;
  dayName: string;
  isLeap: boolean;
  jieQi: string;
  lunarFestival: string;
  solarFestival: string;
  ganZhiYear: string;
  zodiac: string;
}

export interface RainbowCard {
  id: string;
  colorName: string;
  chakra: string;
  gradient: string;
  meaning: string;
  imbalance: string;
  quotes: string[];
}

export interface TempleLot {
  id: number;
  title: string;
  ganZhi: string;
  level: string;
  story: string;
  poem: string[];
  meaning: string;
  love: string;
  career: string;
  health: string;
  advice: string;
}

export interface AngelCard {
  id: number;
  title: string;
  enTitle: string;
  keywords: string;
  message: string;
  advice: string;
}

export interface GoodGodCard {
  id: number;
  deity: string;
  title: string;
  blessing: string;
  message: string;
  luckyTip: string;
}

export interface MoonOracleCard {
  id: number;
  phase: string;
  enPhase: string;
  symbol: string;
  message: string;
  guidance: string;
  timing: string;
}

export interface LoveBookAnswer {
  id: number;
  answer: string;
  subtext: string;
  action: string;
}

export interface YesNoOracle {
  id: number;
  verdict: 'YES' | 'NO' | 'WAIT' | 'MAYBE';
  label: string;
  color: string;
  desc: string;
  advice: string;
}

export interface LovePoemCard {
  id: number;
  title: string;
  author: string;
  dynasty: string;
  poem: string[];
  allusion: string;
  coreMeaning: string;
  stageAdvice: {
    single: string;
    ambiguous: string;
    dating: string;
    married: string;
    reunion: string;
  };
  blessing: string;
}

export interface LoveStoryCard {
  id: number;
  title: string;
  theme: string;
  story: string;
  insight: string;
  advice: string;
}
