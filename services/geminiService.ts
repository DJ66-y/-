import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Using Gemini 2.5 Flash for speed as requested for general queries
const MODEL_NAME = 'gemini-2.5-flash';

class GeminiService {
  private ai: GoogleGenAI;
  private apiKey: string | undefined;

  constructor() {
    this.apiKey = process.env.API_KEY;
    if (this.apiKey) {
      this.ai = new GoogleGenAI({ apiKey: this.apiKey });
    } else {
      console.warn("API_KEY is missing in process.env");
      // Fallback or error handling is managed in the component
      this.ai = new GoogleGenAI({ apiKey: 'dummy' }); 
    }
  }

  async sendMessage(
    message: string, 
    history: { role: string; parts: { text: string }[] }[]
  ): Promise<string> {
    if (!this.apiKey) {
      throw new Error("API Key not configured. Please check environment variables.");
    }

    try {
      const model = this.ai.models;
      
      const systemInstruction = `
        你叫“机械制图助手”，是专为中职学生设计的机械制图(Mechanical Drafting)智能助教。
        你的目标是用通俗易懂、鼓励性的语言解释制图概念，帮助学生解决绘图中的困惑。
        
        核心知识库：
        1. 投影法基础：三视图（主、俯、左）的形成与“长对正、高平齐、宽相等”规律。
        2. 几何作图：重点掌握圆弧连接（外切、内切）的圆心找法和切点定法。
        3. 国家标准(GB/T)：图幅、比例、字体、图线、尺寸标注规范。
        4. 表达方法：剖视图、断面图的画法与识读。
        
        回答风格：
        - 专业准确：严格遵循中国国家标准 (GB)。
        - 循循善诱：如果是步骤类问题，请分点回答（第一步... 第二步...）。
        - 简洁明了：避免过于晦涩的学术词汇，适合中职学生阅读。
        
        语言：简体中文。
      `;

      const response: GenerateContentResponse = await model.generateContent({
        model: MODEL_NAME,
        contents: message,
        config: {
          systemInstruction: systemInstruction,
        },
      });

      return response.text || "我暂时无法生成回答，请稍后再试。";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();