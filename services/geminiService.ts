
import { GoogleGenAI, Type } from "@google/genai";
import { BaziData, AnalysisResult } from "../types";

export const getBaziAnalysisWithGemini = async (data: BaziData): Promise<AnalysisResult> => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error("配置错误：未检测到 API 密钥，请在 .env.local 文件中设置 GEMINI_API_KEY");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    你是一位精通《三命通会》、《子平真诠》与现代心理学的顶级命理宗师。请根据提供的八字四柱，进行一场“雅致、深邃、透彻”的命理精批。
    
    【生辰八字】
    四柱：${data.yearPillar} ${data.monthPillar} ${data.dayPillar} ${data.hourPillar}
    日主：${data.dayMaster}，五行：${data.wuxing.join('、')}，性别：${data.gender === 'male' ? '男' : '女'}
    
    【任务指令】
    1. 开篇格调：每个模块开头必须提供一个【四字总结小标题】（例如：寒木向阳、金水相涵）。
    2. 文学性表达：使用专业且具美感的命理术语开篇（如“格成从财”、“晚岁弥坚”），随后进行因果深度解析。
    3. 浅白对照：在每个部分的专业解析之后，必须增加一个【浅白解析】模块，用最直观、接地气的大白话总结核心点，让非专业人士也能瞬间秒懂。
    4. 结构分段：内容必须分段明确，核心观点应单独成段，阅读体验要轻量。
    5. 性格验点：提供 5 条极其精准的性格特征。格式必须为：数字序号 + 【标签名称】：详细解释。每一条必须独立成行。
    6. 逻辑校准：形容重情义且有底线者请使用“吃软不吃硬”。
    7. 深度拓展：分析要透彻，不仅要说现状，更要说“因果”。

    【返回 JSON 格式要求】
    请严格按照以下结构返回 JSON，确保 destiny 字段包含命格综述、性格验点和浅白解析。
    {
      "destiny": "【四字标题】\n\n[专业命理综述...]\n\n性格验点：\n1.【标签】：解释...\n2.【标签】：解释...\n\n【浅白解析】\n[用大白话总结你的性格核心，像老友聊天一样直白]",
      "career": "【四字标题】\n\n[专业财官分析...]\n\n【浅白解析】\n[用大白话告诉他到底能不能发财，适合干什么，避开什么坑]",
      "marriage": "【四字标题】\n\n[专业正缘特征与观感...]\n\n【浅白解析】\n[用大白话描述他未来另一半是什么样的，怎么相处才不吵架]",
      "wuxingAnalysis": "【四字标题】\n\n[专业盈缺解析...]\n\n【浅白解析】\n[用大白话告诉他平时穿什么颜色、往哪走、注意什么身体部位]"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destiny: { type: Type.STRING },
            career: { type: Type.STRING },
            marriage: { type: Type.STRING },
            wuxingAnalysis: { type: Type.STRING }
          },
          required: ["destiny", "career", "marriage", "wuxingAnalysis"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("AI 响应异常");
    return JSON.parse(resultText);
  } catch (error: any) {
    console.error("Gemini Error:", error);
    throw new Error(`天机运行受阻：${error.message}`);
  }
};
