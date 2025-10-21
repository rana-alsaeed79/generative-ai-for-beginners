"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  businessName: z.string().min(2, "الاسم قصير جدًا"),
  industry: z.string().min(2, "البيان غير كافٍ"),
  targetAudience: z.string().min(5, "يرجى إضافة تفاصيل أكثر"),
  region: z.string().min(2, "يرجى تحديد المنطقة"),
  budget: z.string().min(1, "حدد الميزانية"),
  goals: z.string().min(5, "أضف أهدافًا واضحة"),
});

type FormValues = z.infer<typeof schema>;

export default function WizardPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setResult(data?.plan ?? "");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold">معالج إنشاء الخطة التسويقية</h1>
      <p className="mt-2 text-foreground/70">أجب عن الأسئلة التالية لنولّد لك دراسة سوق وخطة تسويقية.</p>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {step === 1 && (
          <div className="space-y-4">
            <Field label="اسم النشاط" error={errors.businessName?.message}>
              <input className="w-full border rounded-xl px-4 py-3 bg-background" {...register("businessName")} />
            </Field>
            <Field label="الصناعة" error={errors.industry?.message}>
              <input className="w-full border rounded-xl px-4 py-3 bg-background" {...register("industry")} />
            </Field>
            <div className="flex gap-3">
              <button type="button" className="px-5 py-3 rounded-full border" onClick={() => setStep(2)}>التالي</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <Field label="الجمهور المستهدف" error={errors.targetAudience?.message}>
              <textarea className="w-full border rounded-xl px-4 py-3 bg-background" rows={4} {...register("targetAudience")} />
            </Field>
            <Field label="المنطقة/الدولة" error={errors.region?.message}>
              <input className="w-full border rounded-xl px-4 py-3 bg-background" {...register("region")} />
            </Field>
            <div className="flex gap-3">
              <button type="button" className="px-5 py-3 rounded-full border" onClick={() => setStep(1)}>السابق</button>
              <button type="button" className="px-5 py-3 rounded-full border" onClick={() => setStep(3)}>التالي</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Field label="الميزانية الشهرية التقريبية" error={errors.budget?.message}>
              <input className="w-full border rounded-xl px-4 py-3 bg-background" placeholder="مثال: 5000 USD" {...register("budget")} />
            </Field>
            <Field label="الأهداف" error={errors.goals?.message}>
              <textarea className="w-full border rounded-xl px-4 py-3 bg-background" rows={4} placeholder="مثال: زيادة المبيعات 20% خلال 3 أشهر" {...register("goals")} />
            </Field>
            <div className="flex gap-3">
              <button type="button" className="px-5 py-3 rounded-full border" onClick={() => setStep(2)}>السابق</button>
              <button type="submit" className="px-5 py-3 rounded-full bg-foreground text-background" disabled={loading}>{loading ? "جاري التوليد..." : "توليد الخطة"}</button>
            </div>
          </div>
        )}
      </form>

      {result && (
        <div className="mt-10 p-6 border rounded-2xl bg-foreground/5 whitespace-pre-wrap">
          {result}
        </div>
      )}
    </main>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-2 font-medium">{label}</div>
      {children}
      {error && <div className="mt-1 text-sm text-red-600">{error}</div>}
    </label>
  );
}

