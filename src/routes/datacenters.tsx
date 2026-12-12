import { createFileRoute } from "@tanstack/react-router";
import { Hero, Section, Tile } from "../components/site";
import { Footprint } from "../components/footprint";

export const Route = createFileRoute("/datacenters")({
  head: () => ({ meta: [{ title: "الطلب على الخدمات الرقمية ومراكز البيانات" }, { name: "description", content: "السحابة والذكاء الاصطناعي والهواتف وأثرها على طاقة مراكز البيانات." }] }),
  component: Page,
});

function Page() {
  return (
    <div className="space-y-6">
      <Hero emoji="☁️" title="الطلب المتزايد على الحوسبة" sub="الخدمات الرقمية ومراكز البيانات (Data Centers)" />
      <Section n={1} title="إحنا بنستخدم الخدمات دي كل يوم">
        <div className="grid gap-3 sm:grid-cols-2">
          <Tile icon="☁️" title="السحابة" text="تخزين الصور والملفات ومشاركتها أونلاين." />
          <Tile icon="🧠" title="الذكاء الاصطناعي" text="تدريب وتشغيل النماذج بيحتاج آلاف المعالجات." />
          <Tile icon="📱" title="الهواتف الذكية" text="كل تطبيق بيكلم خوادم في مراكز البيانات." />
          <Tile icon="🎬" title="البث" text="فيديوهات وألعاب بتشتغل على خوادم بعيدة." />
        </div>
      </Section>
      <Section n={2} title="الحاجات اللي الموبايل سهّل بيها حياتنا اليومية">
        <p>قبل الموبايل الذكي كانت الحاجات دي تاخد وقت ومجهود كبير. دلوقتي كلها بقت في إيدنا:</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Tile icon="💬" title="الاتصال والرسائل" text="كلام وصوت وصورة مع أي حد في ثانية، من غير مكالمات دولية غالية." />
          <Tile icon="💳" title="الدفع الإلكتروني" text="نشتري ونحسب الفاتورة ونحوّل فلوس من البيت من غير ما نمشي للبنك." />
          <Tile icon="🗺️" title="الملاحة والخريطة" text="نعرف الطريق ونختار أقرب طريق ونتابع المواصلات لحظة بلحظة." />
          <Tile icon="📷" title="التصوير والتوثيق" text="نصور أي حاجة ونحفظها ونشاركها فوراً بدل الكاميرا والورق." />
          <Tile icon="🛒" title="التسوق والطلبات" text="نطلب أكل وحاجات البيت وتوصلنا لحد الباب." />
          <Tile icon="📚" title="التعليم أونلاين" text="نذاكر ونشروحات ونحل أسئلة في أي وقت ومن أي مكان." />
          <Tile icon="🏥" title="الصحة" text="نحجز دكتور ونتابع الخطوات والنوم ونبعت الوصفة أونلاين." />
          <Tile icon="🏛️" title="الخدمات الحكومية" text="نخلص أوراقنا وندرّج ونسدد الرسوم من الموبايل." />
        </div>
        <p>كل حاجة من دي معمولة على سيرفرات في مراكز البيانات، وده بيشرح ليه الطلب على الحوسبة بيرتفع كل سنة.</p>
      </Section>
      <Section n={3} title="أرقام بين 2010 و 2025">
        <p>رغم إن كل خادم بقى أكفأ بكتير، عدد الخوادم والعمليات زاد بشكل ضخم، فاستهلاك مراكز البيانات الكلي للطاقة في ارتفاع. تقارير وكالة الطاقة الدولية بتقدّره بحوالي 1–1.5% من كهربا العالم، ومتوقع يتضاعف مع انتشار الذكاء الاصطناعي.</p>
        <div className="rounded-2xl bg-secondary p-4 text-center font-bold text-primary">كفاءة أعلى للمعالج ➕ طلب أكبر بكتير ⬅️ استهلاك كلي أعلى</div>
      </Section>
      <Section n={4} title="احسبي بصمتك الرقمية 🔋">
        <Footprint />
      </Section>
    </div>
  );
}
