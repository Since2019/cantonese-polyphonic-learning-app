import { expressionLevels, expressions } from "../../data";

export default function ExpressionsOverview() {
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
        <p className="eyebrow dark"><span>●</span> 單元 03</p>
        <h1 className="unit-title">地道表達</h1>
        <p className="en unit-hero-en">Idiomatic Cantonese expressions, split by how often you will use them</p>
        <p className="unit-hero-desc">按常用程度分三級：先學日日都用嗰啲，再慢慢加。揀一級開始。</p>
      </section>

      <section className="section units-section">
        <div className="unit-grid">
          {expressionLevels.map((lv) => {
            const items = expressions
              .filter((item) => item.level === lv.level)
              .sort((a, b) => a.rank - b.rank);
            return (
              <article className="unit-card" key={lv.slug}>
                <p className="unit-num">單元 {lv.num}</p>
                <h3>{lv.title.replace("地道表達 · ", "")}</h3>
                <p className="en unit-card-en">{lv.titleEn}</p>
                <p className="unit-desc">{lv.desc}</p>
                <p className="en unit-desc-en">{lv.descEn}</p>
                <p className="unit-meta">{items.length} 張表達卡 · {items.map((item) => item.phrase).join("、")}</p>
                <a className="primary-button unit-start" href={`/learn/expressions/${lv.slug}`}>
                  開始單元 <span>→</span>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <footer>
        <div className="brand"><span>粵</span> 粵字醒</div>
        <p>聽得明，更要讀得準、寫得啱。</p>
        <a href="/">返首頁 ↑</a>
      </footer>
    </main>
  );
}
