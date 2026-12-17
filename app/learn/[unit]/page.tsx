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
    title: "识字 · 多音字",
    titleEn: "Polyphonic characters",
    next: "mistakes",
    nextTitle: "避错 · 正字与读音陷阱",
    Section: PolyphonicSection,
  },
  mistakes: {
    num: "02",
    title: "避错 · 正字与读音陷阱",
    titleEn: "Common mistakes & pronunciation traps",
    next: "expressions",
    nextTitle: "地道表达",
    Section: MistakesSection,
  },
  expressions: {
    num: "03",
    title: "地道表达",
    titleEn: "Idiomatic Cantonese expressions",
    next: "quiz",
    nextTitle: "挑战 · 发音测验",
    Section: ExpressionsSection,
  },
  quiz: {
    num: "04",
    title: "挑战 · 发音测验",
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
        <a className="brand" href="/" aria-label="粤字醒首页"><span>粵</span> 粤字醒</a>
        <nav aria-label="主导航">
          <a href="/learn/polyphonic">识字</a>
          <a href="/learn/mistakes">避错</a>
          <a href="/learn/expressions">地道表达</a>
          <a href="/learn/quiz">挑战</a>
        </nav>
        <a className="nav-cta" href="/">返首页 <span>↩</span></a>
      </header>

      <section className="unit-hero">
        <a className="unit-back" href="/#units">← 全部单元</a>
        <p className="eyebrow dark"><span>●</span> 单元 {config.num}</p>
        <h1 className="unit-title">{config.title}</h1>
        <p className="en unit-hero-en">{config.titleEn}</p>
      </section>

      <Section />

      <section className="unit-next">
        {config.next ? (
          <>
            <p>呢个单元学完啦，下一站：</p>
            <a className="primary-button" href={`/learn/${config.next}`}>
              下一个单元 · {config.nextTitle} <span>→</span>
            </a>
          </>
        ) : (
          <>
            <p>四个单元全部行完，醒目晒！</p>
            <a className="primary-button" href="/#units">
              返去拣单元再练 <span>↻</span>
            </a>
          </>
        )}
      </section>

      <footer>
        <div className="brand"><span>粵</span> 粤字醒</div>
        <p>听得明，更要读得准、写得啱。</p>
        <a href="/">返首页 ↑</a>
      </footer>
    </main>
  );
}
