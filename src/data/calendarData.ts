import { Solar } from 'lunar-javascript';
import { FullLunarInfo, HolidayInfo } from '../types';
import { FIXED_TAIWAN_HOLIDAYS } from './holidays2026_2033';

const S2T_MAP: Record<string, string> = {
  闰: '閏',
  惊: '驚',
  蛰: '蟄',
  谷: '穀',
  种: '種',
  处: '處',
  腊: '臘',
  龙: '龍',
  马: '馬',
  鸡: '雞',
  猪: '豬',
  节: '節',
  夕: '夕',
  端: '端',
  阳: '陽',
  重: '重',
  元: '元',
  宵: '宵',
  岁: '歲',
  实: '實',
  万: '萬',
  圣: '聖',
  诞: '誕',
};

function toTraditional(text: string): string {
  if (!text) return '';
  return text
    .split('')
    .map((ch) => S2T_MAP[ch] ?? ch)
    .join('');
}

export function formatDateKey(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function getFullLunarInfo(year: number, monthIndex: number, day: number): FullLunarInfo {
  const solar = Solar.fromYmd(year, monthIndex + 1, day);
  const lunar = solar.getLunar();
  const nextLunar = Solar.fromYmd(year, monthIndex + 1, day).next(1).getLunar();

  const rawMonth = lunar.getMonth();
  const isLeap = rawMonth < 0;
  const absMonth = Math.abs(rawMonth);
  const monthNames = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '冬月', '臘月'];
  const monthName = `${isLeap ? '閏' : ''}${monthNames[absMonth] || `${toTraditional(lunar.getMonthInChinese())}月`}`;
  const dayName = toTraditional(lunar.getDayInChinese());
  const jieQi = toTraditional(lunar.getJieQi());

  let lunarFestival = '';
  const lDay = lunar.getDay();
  if (!isLeap) {
    if (nextLunar.getMonth() === 1 && nextLunar.getDay() === 1) {
      lunarFestival = '除夕';
    } else if (absMonth === 1 && lDay === 1) {
      lunarFestival = '春節';
    } else if (absMonth === 1 && lDay === 2) {
      lunarFestival = '初二回娘家';
    } else if (absMonth === 1 && lDay === 15) {
      lunarFestival = '元宵節';
    } else if (absMonth === 5 && lDay === 5) {
      lunarFestival = '端午節';
    } else if (absMonth === 7 && lDay === 7) {
      lunarFestival = '七夕';
    } else if (absMonth === 7 && lDay === 15) {
      lunarFestival = '中元節';
    } else if (absMonth === 8 && lDay === 15) {
      lunarFestival = '中秋節';
    } else if (absMonth === 9 && lDay === 9) {
      lunarFestival = '重陽節';
    } else if (absMonth === 12 && lDay === 8) {
      lunarFestival = '臘八節';
    }
  }

  let solarFestival = '';
  const mmdd = `${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  if (mmdd === '01-01') solarFestival = '元旦';
  else if (mmdd === '02-14') solarFestival = '情人節';
  else if (mmdd === '02-28') solarFestival = '和平紀念日';
  else if (mmdd === '04-04') solarFestival = '兒童節';
  else if (mmdd === '05-01') solarFestival = '勞動節';
  else if (mmdd === '08-08') solarFestival = '父親節';
  else if (mmdd === '09-28') solarFestival = '教師節';
  else if (mmdd === '10-10') solarFestival = '國慶日';
  else if (mmdd === '10-25') solarFestival = '光復紀念日';
  else if (mmdd === '12-25') solarFestival = '行憲紀念日';

  return {
    monthName,
    dayName,
    isLeap,
    jieQi,
    lunarFestival,
    solarFestival,
    ganZhiYear: toTraditional(lunar.getYearInGanZhi()),
    zodiac: toTraditional(lunar.getYearShengXiao()),
  };
}

export function getHolidayInfo(
  year: number,
  monthIndex: number,
  day: number,
  dayOfWeek: number
): { holiday: HolidayInfo | null; isOff: boolean } {
  const key = formatDateKey(year, monthIndex, day);
  const explicit = FIXED_TAIWAN_HOLIDAYS[key];
  if (explicit) {
    return { holiday: explicit, isOff: !explicit.isMakeUpWorkday };
  }

  // Dynamic Taiwanese national holiday check for 2029–2033
  if (year >= 2029) {
    const solar = Solar.fromYmd(year, monthIndex + 1, day);
    const lunar = solar.getLunar();
    const nextLunar = solar.next(1).getLunar();
    const next2Lunar = solar.next(2).getLunar();
    const lm = lunar.getMonth();
    const ld = lunar.getDay();
    const jieQi = toTraditional(lunar.getJieQi());
    const mmdd = `${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    let name = '';
    if (mmdd === '01-01') name = '元旦';
    else if (mmdd === '02-28') name = '和平紀念日';
    else if (mmdd === '04-04') name = '兒童節';
    else if (jieQi === '清明') name = '清明節';
    else if (mmdd === '05-01') name = '勞動節';
    else if (mmdd === '09-28') name = '教師節';
    else if (mmdd === '10-10') name = '國慶日';
    else if (mmdd === '10-25') name = '光復紀念日';
    else if (mmdd === '12-25') name = '行憲紀念日';
    else if (next2Lunar.getMonth() === 1 && next2Lunar.getDay() === 1) name = '小年夜';
    else if (nextLunar.getMonth() === 1 && nextLunar.getDay() === 1) name = '除夕';
    else if (lm === 1 && ld === 1) name = '春節初一';
    else if (lm === 1 && ld === 2) name = '春節初二';
    else if (lm === 1 && ld === 3) name = '春節初三';
    else if (lm === 5 && ld === 5) name = '端午節';
    else if (lm === 8 && ld === 15) name = '中秋節';

    if (name) {
      return { holiday: { name, isNationalHoliday: true }, isOff: true };
    }
  }

  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  return { holiday: null, isOff: isWeekend };
}

export function getLunarText(year: number, monthIndex: number, day: number): string {
  const key = formatDateKey(year, monthIndex, day);
  const explicit = FIXED_TAIWAN_HOLIDAYS[key];
  if (explicit) return explicit.name;

  const info = getFullLunarInfo(year, monthIndex, day);
  if (info.lunarFestival) return info.lunarFestival;
  if (info.jieQi) return info.jieQi;
  if (info.solarFestival) return info.solarFestival;
  if (info.dayName === '初一') return info.monthName;
  return info.dayName;
}
