import { notFound } from "next/navigation";
import { ExpressionsSection } from "../../../components";
import { expressionLevels } from "../../../data";

export function generateStaticParams() {
  return expressionLevels.map((lv) => ({ level: lv.slug }));
}

export default async function ExpressionLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const config = expressionLevels.find((lv) => lv.slug === level);
  if (!config) notFound();
  const next = expressionLevels.find((lv) => lv.level === config.level + 1);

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
        <a className="unit-back" href="/learn/expressions">← 地道表達三級</a>
        <p className="eyebrow dark"><span>●</span> 單元 {config.num}</p>
        <h1 className="unit-title">{config.title}</h1>
        <p className="en unit-hero-en">{config.titleEn}</p>
        <p className="unit-hero-desc">{config.desc}</p>
      </section>

      <ExpressionsSection level={config.level} />

      <section className="unit-next">
        {next ? (
          <>
            <p>呢級學完啦，下一級：</p>
            <a className="primary-button" href={`/learn/expressions/${next.slug}`}>
              下一級 · {next.title.replace("地道表達 · ", "")} <span>→</span>
            </a>
          </>
        ) : (
          <>
            <p>三級地道表達全部行完，下一站：</p>
            <a className="primary-button" href="/learn/quiz">
              下一個單元 · 挑戰 · 發音測驗 <span>→</span>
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
