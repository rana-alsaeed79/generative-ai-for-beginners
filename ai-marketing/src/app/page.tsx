"use client";
import { motion } from "framer-motion";
import { ArrowLeft, LineChart, PenTool, Brain } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-6xl font-bold tracking-tight"
              >
                حلول تسويقية ذكية تبدأ بفهم عميق للسوق
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-lg text-foreground/80"
              >
                من دراسة السوق إلى خطة تسويقية متكاملة — منصتنا تولّد لك رؤى وخططًا قابلة للتنفيذ خلال دقائق.
              </motion.p>
              <div className="mt-8 flex items-center gap-3 flex-wrap">
                <a
                  href="#start"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 hover:opacity-90 transition"
                >
                  ابدأ الآن
                  <ArrowLeft className="size-4" />
                </a>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 hover:bg-foreground/5 transition"
                >
                  اكتشف المزايا
                </a>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="relative aspect-[4/3] rounded-3xl border border-foreground/10 bg-gradient-to-br from-foreground/5 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24 border-t border-foreground/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Feature icon={<LineChart />} title="دراسة السوق الذكية" desc="تحليل منافسين، تجزئة العملاء، وتحديد فرص النمو عبر نماذج متقدمة." />
            <Feature icon={<PenTool />} title="خطة تسويقية متكاملة" desc="توليد إستراتيجية محتوى، قنوات، ميزانية، وجداول تنفيذ قابلة للتخصيص." />
            <Feature icon={<Brain />} title="تحسينات مستمرة" desc="تتبّع الأداء وتوصيات فورية لتحسين الحملات بناءً على النتائج." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="start" className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">ابدأ ببناء خطتك الآن</h2>
          <p className="mt-4 text-foreground/80">
            املأ نموذجًا بسيطًا حول نشاطك والجمهور المستهدف وسنتكفّل بالباقي.
          </p>
          <a
            href="/wizard"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 hover:opacity-90 transition"
          >
            ابدأ المعاينة
            <ArrowLeft className="size-4" />
          </a>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-2xl border border-foreground/10 p-6 bg-foreground/5">
      <div className="inline-flex items-center justify-center size-10 rounded-full bg-foreground text-background">
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-foreground/80">{desc}</p>
    </div>
  );
}
