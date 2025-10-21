import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { businessName, industry, targetAudience, region, budget, goals } = body ?? {};

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing OPENAI_API_KEY" }, { status: 500 });
    }

    const client = new OpenAI({ apiKey });

    const prompt =
      "أنت مستشار تسويق محترف. لدى العميل البيانات التالية:\n\n" +
      `اسم النشاط: ${businessName}\n` +
      `الصناعة: ${industry}\n` +
      `الجمهور المستهدف: ${targetAudience}\n` +
      `المنطقة: ${region}\n` +
      `الميزانية الشهرية: ${budget}\n` +
      `الأهداف: ${goals}\n\n` +
      "المطلوب:\n" +
      "1) دراسة سوق مختصرة (حجم السوق، أبرز المنافسين، الشرائح).\n" +
      "2) استراتيجية تسويق متعددة القنوات (SEO/SEM، محتوى، شبكات اجتماعية، إعلانات مدفوعة، بريد).\n" +
      "3) خطة عمل لثلاثة أشهر مع مؤشرات أداء رئيسية (KPIs) وتوزيع الميزانية).\n" +
      "اكتب الإجابة بالعربية، منظمة بعناوين فرعية ونقاط واضحة.";

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "أنت مستشار تسويق يساعد الشركات بخطط فعالة." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
    });

    const plan = completion.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ plan });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

