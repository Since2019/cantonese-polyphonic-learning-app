import { HeroSoundButton } from "./components";

const units = [
  {
    slug: "polyphonic",
    num: "01",
    title: "識字 · 多音字",
    titleEn: "Polyphonic characters",
    desc: "行、重、長、樂、折：同一個字，換個場景換把聲。點字比較讀音，聽錄音跟讀。",
    descEn: "Same character, different sound in a different scene. Compare readings and listen.",
    meta: "5 個字 · 10 個讀音",
  },
  {
    slug: "mistakes",
    num: "02",
    title: "避錯 · 正字與讀音陷阱",
    titleEn: "Common mistakes & pronunciation traps",
    desc: "喺定係、嘅定既，仲有 12 個望落熟口熟面、一開口就讀錯嘅字，同懶音對照。",
    descEn: "Right character, right sound: common mix-ups, 12 pronunciation traps and lazy-sound contrasts.",
    meta: "3 張避錯卡 · 12 個陷阱 · 4 組形近字 · 5 組懶音",
  },
  {
    slug: "expressions",
    num: "03",
    title: "地道表達",
    titleEn: "Idiomatic Cantonese expressions",
    desc: "冇謂、陰功、大把世界：普通話冇一對一說法嘅地道表達，按常用程度分三級，成句記，聽粵語朗讀。",
    descEn: "Expressions Mandarin has no one-to-one equivalent for, learned as whole phrases.",
    meta: "16 張表達卡 · 按常用程度分 3 級",
  },
  {
    slug: "quiz",
    num: "04",
    title: "挑戰 · 發音測驗",
    titleEn: "Pronunciation quiz",
    desc: "快問快答，馬上知道自己最容易錯邊度，答完有解釋。",
    descEn: "Quick-fire questions with explanations, so you find your weak spots fast.",
    meta: "13 題",
  },
];

export default function Home() {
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
        <a className="nav-cta" href="/learn/quiz">今日開練 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>●</span> 粵語唔止一種讀法</p>
          <h1>一字多音，<br /><em>唔好讀錯。</em></h1>
          <p className="intro">從一句話的語境，聽懂一個字的變化。每日 5 分鐘，認清粵語多音字同常見錯字。</p>
          <p className="en intro-en">Hear how one character changes with context. Five minutes a day to master Cantonese polyphonic characters and common wrong characters.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/learn/polyphonic">開始第一課 <span>→</span></a>
            <HeroSoundButton />
          </div>
          <div className="social-proof"><strong>3,280+</strong><span>個學習者今日已經醒目咗</span></div>
        </div>
        <div className="hero-stage" aria-label="行字多音示例">
          <div className="stamp">今日一字<br /><strong>01</strong></div>
          <div className="big-char">行</div>
          <div className="reading-card card-a"><b>haang4</b><span>行街 · 行路</span></div>
          <div className="reading-card card-b"><b>hong4</b><span>銀行 · 行家</span></div>
          <div className="connector c1" /><div className="connector c2" />
          <p className="stage-caption">同一個「行」字，<br />你讀啱咗未？</p>
        </div>
      </section>

      <section className="ticker" aria-label="學習重點">
        <span>多音字</span><b>◆</b><span>正字辨析</span><b>◆</b><span>粵拼聲調</span><b>◆</b><span>生活例句</span><b>◆</b><span>地道表達</span><b>◆</b><span>每日挑戰</span>
      </section>

      <section className="units section" id="units">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark"><span>●</span> 學習單元</p>
            <h2>揀一個單元，<br />入去開始學。</h2>
            <p className="en">Pick a unit and start learning on its own page.</p>
          </div>
          <p>每個單元有自己嘅頁面，入去就係嗰個單元嘅全部內容，學完可以跳去下一個單元，唔使喺首頁一路碌落去。</p>
        </div>
        <div className="unit-grid">
          {units.map((unit) => (
            <article key={unit.slug} className="unit-card">
              <div className="unit-top">
                <span className="card-index">{unit.num}</span>
                <span className="unit-meta">{unit.meta}</span>
              </div>
              <h3>{unit.title}</h3>
              <p className="en unit-title-en">{unit.titleEn}</p>
              <p className="unit-desc">{unit.desc}</p>
              <p className="en">{unit.descEn}</p>
              <a className="primary-button unit-start" href={`/learn/${unit.slug}`}>
                開始單元 <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div className="brand"><span>粵</span> 粵字醒</div>
        <p>聽得明，更要讀得準、寫得啱。</p>
        <a href="#top">返到上面 ↑</a>
      </footer>
    </main>
  );
}
