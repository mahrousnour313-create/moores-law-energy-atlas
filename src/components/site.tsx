import { Tiko } from "./tiko";
import { useState, type ReactNode } from "react";

export function Hero({ emoji, title, sub }: { emoji: string; title: string; sub: string }) {
  return (
    <section className="rounded-3xl bg-linear-to-br from-primary to-[oklch(0.72_0.17_350)] p-8 text-center text-primary-foreground shadow-lg">
      <div className="text-5xl">{emoji}</div>
      <h1 className="mt-3 text-3xl font-extrabold leading-snug md:text-4xl">{title}</h1>
      <p className="mt-3 text-base opacity-90">{sub}</p>
    </section>
  );
}

export function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-card p-6 shadow-md">
      <h2 className="mb-5 flex items-center gap-3 text-2xl font-extrabold text-primary">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-lg text-primary-foreground">{n}</span>
        {title}
      </h2>
      <div className="space-y-3 leading-loose text-foreground/85">{children}</div>
    </section>
  );
}

export function Tile({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="rounded-2xl bg-secondary p-4">
      <div className="text-3xl">{icon}</div>
      <h3 className="mt-1 font-bold text-primary">{title}</h3>
      <p className="text-sm text-foreground/75">{text}</p>
    </div>
  );
}

export function Accordion({ items }: { items: { icon: string; title: string; sub: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={it.title} className="overflow-hidden rounded-2xl border-2 border-secondary">
          <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-3 p-4 text-start">
            <span className="text-3xl">{it.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{it.title}</span>
              <span className="block text-sm text-muted-foreground">{it.sub}</span>
            </span>
            <span className="text-xl text-primary">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="bg-secondary p-4 text-sm leading-loose">{it.body}</p>}
        </div>
      ))}
    </div>
  );
}

export function Quiz({ qs }: { qs: { q: string; options: string[]; answer: number; explain: string }[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const complete = qs.length > 0 && qs.every((_, i) => picked[i] !== undefined);
  const score = qs.reduce((total, q, i) => total + (picked[i] === q.answer ? 1 : 0), 0);
  const ratio = score / qs.length;
  const mood = ratio >= 0.8 ? "celebrating" : ratio >= 0.5 ? "happy" : "encouraging";
  return (
    <div className="space-y-4">
      <div className="text-center">
        <Tiko />
        <p className="mt-3 rounded-2xl bg-primary p-4 text-primary-foreground">أهلاً! أنا <b>تيكو</b> 💖 يلا نختبر معلوماتك يا شاطرة!</p>
      </div>
      {qs.map((q, i) => (
        <div key={q.q} role="group" aria-label={q.q} className="rounded-2xl border-2 border-secondary p-4">
          <p className="mb-3 font-bold">{i + 1}. {q.q}</p>
          <div className="space-y-2">
            {q.options.map((o, j) => {
              const chosen = picked[i] === j;
              const cls = picked[i] === undefined ? "bg-secondary/60" : j === q.answer ? "bg-green-200" : chosen ? "bg-red-200" : "bg-secondary/60";
              return (
                <button type="button" key={o} onClick={() => setPicked({ ...picked, [i]: j })} className={`block w-full rounded-xl p-3 text-start text-sm ${cls}`}>
                  {o}
                </button>
              );
            })}
          </div>
          {picked[i] !== undefined && (picked[i] === q.answer ? (
            <p className="mt-3 rounded-xl bg-green-200 p-3 text-sm font-extrabold text-green-900">شطووووور 🎉 إجابة صح!</p>
          ) : (
            <p className="mt-3 rounded-xl bg-red-200 p-3 text-sm leading-loose text-red-900">
              <b>مش كده 💖</b> {q.explain}
            </p>
          ))}
        </div>
      ))}
      {complete && (
        <section role="status" aria-live="polite" aria-atomic="true" aria-label="نتيجة الاختبار" className="rounded-3xl border-2 border-primary bg-secondary p-5">
          <h2 className="mb-4 text-center text-2xl font-extrabold text-primary">نتيجة الاختبار</h2>
          <div className="flex items-center justify-center gap-3 sm:gap-6">
            <Tiko mood={mood} className="h-28 w-28 sm:h-40 sm:w-40" />
            <div className="min-w-0 text-center">
              <p className="text-lg font-bold text-primary">درجتك</p>
              <p className="whitespace-nowrap text-2xl font-extrabold text-primary sm:text-3xl">{score} من {qs.length}</p>
            </div>
          </div>
          <p className="mt-4 text-center font-bold text-primary">
            {mood === "celebrating" ? "شطووووور! تيكو فرحانة بيكي جدًا 🎉" : mood === "happy" ? "برافو عليكي! نتيجة حلوة، وراجعي اللي غلطتي فيه 💖" : "متزعليش! تيكو معاكي، راجعي التفسيرات وحاولي تاني 💪"}
          </p>
        </section>
      )}
    </div>
  );
}
