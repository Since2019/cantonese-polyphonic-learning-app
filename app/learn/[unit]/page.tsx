import { notFound } from "next/navigation";
import {
  PolyphonicSection,
  MistakesSection,
  ExpressionsSection,
  QuizSection,
} from "../../components";

const units = {
  polyphonic: {
    num: "01",
    title: "識字 · 多音字",
    titleEn: "Polyphonic characters",
    next: "mistakes",
    nextTitle: "避錯 · 正字與讀音陷阱",
    Section: PolyphonicSection,
  },
  mistakes: {
    num: "02",
    title: "避錯 · 正字與讀音陷阱",
    titleEn: "Common mistakes & pronunciation traps",
    next: "expressions",
    nextTitle: "地道表達",
    Section: MistakesSection,
  },
  expressions: {
    num: "03",
    title: "地道表達",
    titleEn: "Idiomatic Cantonese expressions",
    next: "quiz",
    nextTitle: "挑戰 · 發音測驗",
    Section: ExpressionsSection,
  },
  quiz: {
    num: "04",
    title: "挑戰 · 發音測驗",
    titleEn: "Pronunciation quiz",
    next: null,
    nextTitle: null,
    Section: QuizSection,
  },
} as const;

type UnitSlug = keyof typeof units;

export function generateStaticParams() {
  return Object.keys(units).map((unit) => ({ unit }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ unit: string }>;
}) {
  const { unit } = await params;
  const config = units[unit as UnitSlug];
  if (!config) notFound();
  const { Section } = config;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="/" aria-label="粵字醒首頁"><span>粵</span> 粵字醒</a>
        <nav aria-label="主導航">
          <a href="/learn/polyphonic">識字</a>
          <a href="/learn/mistakes">避錯</a>
          <a href="/learn/expressions">地道表達</a>
          <a href="/learn/quiz">挑戰</a>
        </nav>
        <a className="nav-cta" href="/">返首頁 <span>↩</span></a>
      </header>

      <section className="unit-hero">
        <a className="unit-back" href="/#units">← 全部單元</a>
        <p className="eyebrow dark"><span>●</span> 單元 {config.num}</p>
        <h1 className="unit-title">{config.title}</h1>
        <p className="en unit-hero-en">{config.titleEn}</p>
      </section>

      <Section />

      <section className="unit-next">
        {config.next ? (
          <>
            <p>呢個單元學完啦，下一站：</p>
            <a className="primary-button" href={`/learn/${config.next}`}>
              下一個單元 · {config.nextTitle} <span>→</span>
            </a>
          </>
        ) : (
          <>
            <p>四個單元全部行完，醒目曬！</p>
            <a className="primary-button" href="/#units">
              返去揀單元再練 <span>↻</span>
            </a>
          </>
        )}
      </section>

      <footer>
        <div className="brand"><span>粵</span> 粵字醒</div>
        <p>聽得明，更要讀得準、寫得啱。</p>
        <a href="/">返首頁 ↑</a>
      </footer>
    </main>
  );
}
