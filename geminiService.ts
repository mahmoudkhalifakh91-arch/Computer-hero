import { GoogleGenAI } from "@google/genai";
import { Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getExplanation = async (partName: string, category: Category): Promise<string> => {
  try {
    let categoryArabic = '';
    switch (category) {
      case Category.INPUT: categoryArabic = 'وحدات الإدخال'; break;
      case Category.OUTPUT: categoryArabic = 'وحدات الإخراج'; break;
      case Category.PROCESSING_STORAGE: categoryArabic = 'وحدات المعالجة والتخزين'; break;
      case Category.NETWORKING: categoryArabic = 'الشبكات والاتصال'; break;
    }
                           
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "أنت معلم حاسب آلي ذكي ومرح للأطفال. مهمتك شرح مكونات الحاسب بأسلوب مبسط ومشجع. اجعل الرد باللغة العربية البسيطة. لا تستخدم تنسيقات معقدة.",
      },
      contents: `
        الجزء: "${partName}"
        التصنيف: "${categoryArabic}"
        
        المطلوب:
        1. اشرح لماذا يعتبر هذا الجزء من هذا التصنيف في جملة واحدة بسيطة جداً.
        2. أضف فقرة "هل تعلم؟" قصيرة ومثيرة للاهتمام عن هذا الجزء (مثلاً معلومة تاريخية، أو استخدام غير معتاد، أو كيف يعمل بتبسيط شديد).
      `,
    });

    return response.text || "لم أستطع الحصول على شرح حالياً، لكن إجابتك صحيحة!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "أحسنت! هذا تصنيف صحيح.";
  }
};