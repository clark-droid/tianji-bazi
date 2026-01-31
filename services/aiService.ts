import { BaziData, AnalysisResult } from '../types';
import { getBaziAnalysisWithGemini } from './geminiService';
import { getBaziAnalysisWithOpenAI } from './openaiService';

/**
 * 统一的 AI 服务，支持多个 API 提供商，自动切换和回退
 * 优先级：OpenAI > Gemini
 */
export const getBaziAnalysis = async (data: BaziData): Promise<AnalysisResult> => {
  const openaiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;

  // 优先使用 OpenAI（如果配置了）
  if (openaiKey) {
    try {
      console.log('尝试使用 OpenAI API...');
      return await getBaziAnalysisWithOpenAI(data);
    } catch (error: any) {
      console.warn('OpenAI API 失败，尝试回退到 Gemini:', error.message);
      // 如果 OpenAI 失败，尝试 Gemini
      if (geminiKey) {
        try {
          console.log('回退到 Gemini API...');
          return await getBaziAnalysisWithGemini(data);
        } catch (geminiError: any) {
          throw new Error(`所有 API 都失败：OpenAI(${error.message}), Gemini(${geminiError.message})`);
        }
      } else {
        throw error;
      }
    }
  }

  // 如果没有 OpenAI，使用 Gemini
  if (geminiKey) {
    try {
      console.log('使用 Gemini API...');
      return await getBaziAnalysisWithGemini(data);
    } catch (error: any) {
      throw new Error(`Gemini API 失败：${error.message}`);
    }
  }

  // 都没有配置
  throw new Error("未配置任何 API 密钥，请设置 OPENAI_API_KEY 或 GEMINI_API_KEY");
};
