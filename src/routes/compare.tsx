import { createFileRoute } from "@tanstack/react-router";
import { Hero, Quiz, Section, Tile } from "../components/site";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "مقارنة الخوادم والخلاصة" }, { name: "description", content: "خادم 2010 مقابل الخادم الحديث، ودور GPU و TPU، واختبار سريع." }] }),
  component: Page,
});

const rows = [
  ["المعالج", "4–8 أنوية", "64–128 نواة"],
  ["الذاكرة", "حوالي 32–64 جيجا", "512 جيجا وأكتر"],
  ["الأداء لكل واط", "منخفض", "أعلى بأضعاف كتير"],
  ["الاستهلاك الكلي للخادم", "أقل", "مماثل أو أعلى"],
];

function Page() {
  return (
    <div className="space-y-6">
      <Hero emoji="⚖️" title="المقارنة والخلاصة" sub="خادم 2010 مقابل الخادم الحديث" />
      <Section n={1} title="جدول المقارنة">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-primary text-primary-foreground"><th className="p-3">العنصر</th><th className="p-3">خادم 2010</th><th className="p-3">خادم حديث</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]} className="odd:bg-secondary">{r.map((c) => <td key={c} className="p-3 text-center">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">أرقام تقريبية؛ يمكن الرجوع لمقياس SPECpower_ssj2008 للقياس الدقيق.</p>
      </Section>
      <Section n={2} title="المعالجات المتخصصة GPU / TPU">
        <div className="grid gap-3 sm:grid-cols-2">
          <Tile icon="🎮" title="GPU" text="آلاف الأنوية الصغيرة بتنفّذ عمليات متوازية بكفاءة طاقة أعلى في الذكاء الاصطناعي." />
          <Tile icon="🧮" title="TPU" text="معالج مصمم خصيصاً لعمليات الشبكات العصبية، فبيوفر طاقة كتير مقارنة بالمعالج العادي." />
        </div>
      </Section>
      <Section n={3} title="الخلاصة">
        <p>قانون مور خلّى كل عملية حسابية أرخص في الطاقة، لكن الطلب على الحوسبة زاد أسرع، فالاستهلاك الكلي ما قلّش. والحل في المعالجات المتخصصة والتبريد الذكي والطاقة المتجددة. 💖</p>
      </Section>
      <section className="rounded-3xl bg-card p-6 shadow-md">
        <Quiz qs={[
          { q: "قانون مور بيقول إن عدد الترانزستورات بيتضاعف كل قد إيه؟", options: ["كل سنة", "كل سنتين تقريباً", "كل 10 سنين"], answer: 1 },
          { q: "إيه من دول تحدي فيزيائي للتصغير؟", options: ["تيارات التسرب", "سرعة النت", "حجم الشاشة"], answer: 0 },
          { q: "ليه استهلاك مراكز البيانات الكلي بيزيد؟", options: ["المعالجات بقت أسوأ", "الطلب على الخدمات زاد جداً", "مفيش تبريد"], answer: 1 },
          { q: "أول جيل في الحواسيب كان شغال بإيه؟", options: ["الترانزستور", "الصمامات المفرغة", "الدوائر المتكاملة"], answer: 1 },
          { q: "مين اللي توقّع قانون مور سنة 1965؟", options: ["جوردون مور", "أينشتاين", "نيوتن"], answer: 0 },
          { q: "تيارات التسرب بتحصل ليه؟", options: ["النت بطيء", "الشاشة كبيرة", "العازل بقى رفيع جداً والإلكترونات بتعدّيه"], answer: 2 },
          { q: "القاعدة اللي وقفت من حوالي 2005 هي إيه؟", options: ["Dennard Scaling", "قانون أوم", "قانون نيوتن"], answer: 0 },
          { q: "استهلاك مراكز البيانات من كهربا العالم حوالي كام؟", options: ["50%", "1–1.5%", "10%"], answer: 1 },
          { q: "معالج TPU اتعمل أساساً علشان إيه؟", options: ["الشبكات العصبية", "الطباعة", "الأغاني"], answer: 0 },
          { q: "الخادم الحديث فيه كام نواة تقريباً؟", options: ["4–8 أنوية", "64–128 نواة", "نواة واحدة"], answer: 1 },
        ]} />
      </section>
    </div>
  );
}
