import { useState } from "react";

const ITEMS = [
  { key: "video", icon: "🎬", label: "فيديو وبث", wh: 80 },
  { key: "games", icon: "🎮", label: "ألعاب أونلاين", wh: 50 },
  { key: "social", icon: "💬", label: "سوشيال ميديا ورسائل", wh: 20 },
  { key: "study", icon: "📚", label: "مذاكرة وتصفح", wh: 10 },
] as const;

type Key = (typeof ITEMS)[number]["key"];

export function Footprint() {
  const [hours, setHours] = useState<Record<Key, number>>({ video: 2, games: 1, social: 2, study: 1 });
  const daily = ITEMS.reduce((s, i) => s + hours[i.key] * i.wh, 0);
  const yearlyKwh = Math.round((daily * 365) / 1000);
  const bulbs = Math.round(daily / 10);
  return (
    <div className="space-y-4">
      <p>حرّكي المؤشر وشوفي يومك الرقمي بيستهلك قد إيه طاقة في مراكز البيانات والشبكات (أرقام تقريبية):</p>
      {ITEMS.map((i) => (
        <label key={i.key} className="block rounded-2xl bg-secondary p-3">
          <div className="flex justify-between font-bold">
            <span>{i.icon} {i.label}</span>
            <span className="text-primary">{hours[i.key]} ساعة</span>
          </div>
          <input
            type="range" min={0} max={8} step={1} value={hours[i.key]}
            onChange={(e) => setHours({ ...hours, [i.key]: Number(e.target.value) })}
            className="mt-2 w-full accent-[var(--primary)]"
            aria-label={i.label}
          />
        </label>
      ))}
      <div className="grid gap-3 text-center sm:grid-cols-3">
        <div className="rounded-2xl bg-primary p-3 text-primary-foreground"><div className="text-2xl font-black">{daily}</div>وات/ساعة في اليوم</div>
        <div className="rounded-2xl bg-primary p-3 text-primary-foreground"><div className="text-2xl font-black">{yearlyKwh}</div>كيلووات/ساعة في السنة</div>
        <div className="rounded-2xl bg-primary p-3 text-primary-foreground"><div className="text-2xl font-black">{bulbs}</div>ساعة نور للمبة 10 وات</div>
      </div>
      <p className="text-sm">تخيّلي لو ملايين الناس عملوا كده كل يوم 🌍 — علشان كده الطلب على مراكز البيانات بيزيد!</p>
    </div>
  );
}
