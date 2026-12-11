import { createFileRoute } from "@tanstack/react-router";
import { Hero, Section, Tile } from "../components/site";

export const Route = createFileRoute("/challenges")({
  head: () => ({ meta: [{ title: "التحديات الفيزيائية لقانون مور" }, { name: "description", content: "تيارات التسرب والحرارة وأثرها على استهلاك الطاقة." }] }),
  component: Page,
});

function Page() {
  return (
    <div className="space-y-6">
      <Hero emoji="🔥" title="الحدود الفيزيائية" sub="إيه اللي بيهدد استمرار قانون مور؟" />
      <Section n={1} title="لما الترانزستور يصغر أوي">
        <p>كل ما الترانزستور بيصغر بنقرب من حجم الذرات نفسها، وهنا بتظهر مشاكل فيزيائية بتخلّي التصغير مش بيقلل الطاقة زي الأول.</p>
      </Section>
      <Section n={2} title="أهم التحديات">
        <div className="grid gap-3 sm:grid-cols-2">
          <Tile icon="💧" title="تيارات التسرب" text="الإلكترونات بتعدّي من العازل الرفيع جداً حتى والترانزستور مقفول، فيضيع جزء من الطاقة طول الوقت." />
          <Tile icon="🌡️" title="الحرارة" text="كثافة ترانزستورات أعلى في مساحة صغيرة = حرارة أكتر، ومحتاجة تبريد بيستهلك كهربا إضافية." />
          <Tile icon="⚛️" title="الحدود الكمّية" text="عند أحجام قليلة النانومترات بتظهر ظواهر كمّية زي النفق الكمّي." />
          <Tile icon="💰" title="التكلفة" text="تصنيع الشرائح الأصغر بقى أغلى وأصعب بكتير." />
        </div>
      </Section>
      <Section n={3} title="أثرها على الطاقة">
        <p>زمان كان التصغير بيقلل الجهد والطاقة تلقائياً (Dennard Scaling)، لكن من حوالي 2005 القاعدة دي وقفت، فبقت الطاقة لكل شريحة بتزيد رغم إن الطاقة لكل عملية بتقل.</p>
      </Section>
    </div>
  );
}
