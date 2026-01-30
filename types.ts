
export interface BaziData {
  yearPillar: string;
  monthPillar: string;
  dayPillar: string;
  hourPillar: string;
  wuxing: string[];
  wuxingStats: Record<string, number>;
  dayMaster: string;
  gender: 'male' | 'female';
  solarDate: string;
  lunarDate: string;
}

export interface AnalysisResult {
  destiny: string;
  career: string;
  marriage: string;
  wuxingAnalysis: string;
}

export type TimePeriod = 'unknown' | 'dawn' | 'morning' | 'noon' | 'afternoon' | 'evening';

export interface UserInput {
  name: string;
  birthDate: string;
  birthTime: string;
  timePeriod: TimePeriod;
  isSpecificTime: boolean;
  gender: 'male' | 'female';
}
