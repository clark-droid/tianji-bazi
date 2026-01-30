
import { Solar, Lunar } from 'lunar-javascript';
import { BaziData, UserInput, TimePeriod } from '../types';

const GAN_WUXING: Record<string, string> = {
  '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土', '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水'
};

const ZHI_WUXING: Record<string, string> = {
  '寅': '木', '卯': '木', '巳': '火', '午': '火', '申': '金', '酉': '金', '亥': '水', '子': '水', '辰': '土', '戌': '土', '丑': '土', '未': '土'
};

const getRandomTimeInPeriod = (period: TimePeriod): string => {
  const ranges: Record<string, [number, number]> = {
    'dawn': [0, 5],
    'morning': [5, 9],
    'noon': [9, 14],
    'afternoon': [14, 18],
    'evening': [18, 24],
    'unknown': [0, 24]
  };
  const [start, end] = ranges[period] || [12, 13];
  const h = Math.floor(Math.random() * (end - start)) + start;
  const m = Math.floor(Math.random() * 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

export const calculateBazi = (input: UserInput): BaziData => {
  if (!input.birthDate) {
    throw new Error('出生日期不能为空');
  }

  const finalTime = input.isSpecificTime ? input.birthTime : getRandomTimeInPeriod(input.timePeriod);
  
  const [year, month, day] = input.birthDate.split('-').map(Number);
  const [hour, minute] = finalTime.split(':').map(Number);

  const date = new Date(year, month - 1, day, hour, minute);
  if (isNaN(date.getTime())) {
    throw new Error('输入的日期格式不正确');
  }

  const solar = Solar.fromDate(date);
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();
  const baziStr = eightChar.toString();
  const pillars = baziStr.split(' ');

  if (pillars.length < 4) {
    throw new Error('八字数据解析异常');
  }

  const yearPillar = pillars[0];
  const monthPillar = pillars[1];
  const dayPillar = pillars[2];
  const hourPillar = pillars[3];

  const getPillarWx = (pillar: string) => {
    const gan = pillar.charAt(0);
    const zhi = pillar.charAt(1);
    return `${GAN_WUXING[gan] || ''}${ZHI_WUXING[zhi] || ''}`;
  };

  const wuxing = [
    getPillarWx(yearPillar),
    getPillarWx(monthPillar),
    getPillarWx(dayPillar),
    getPillarWx(hourPillar)
  ];

  // 统计五行分布
  const stats: Record<string, number> = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
  wuxing.forEach(wxStr => {
    for (const char of wxStr) {
      if (stats[char] !== undefined) {
        stats[char]++;
      }
    }
  });

  return {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    wuxing,
    wuxingStats: stats,
    dayMaster: dayPillar.charAt(0),
    gender: input.gender,
    solarDate: solar.toFullString(),
    lunarDate: lunar.toString()
  };
};
