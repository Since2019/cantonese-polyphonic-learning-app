import { HeroSoundButton } from "./components";

const units = [
  {
    slug: "polyphonic",
    num: "01",
    title: "识字 · 多音字",
    titleEn: "Polyphonic characters",
    desc: "行、重、長、樂、折：同一个字，换个场景换把声。点字比较读音，听录音跟读。",
    descEn: "Same character, different sound in a different scene. Compare readings and listen.",
    meta: "5 个字 · 10 个读音",
  },
  {
    slug: "mistakes",
    num: "02",
    title: "避错 · 正字与读音陷阱",
    titleEn: "Common mistakes & pronunciation traps",
    desc: "喺定係、嘅定既，仲有 12 个望落熟口熟面、一开口就读错嘅字，同懒音对照。",
    descEn: "Right character, right sound: common mix-ups, 12 pronunciation traps and lazy-sound contrasts.",
    meta: "3 张避错卡 · 12 个陷阱 · 5 组懒音",
  },
  {
    slug: "expressions",
    num: "03",
    title: "地道表达",
    titleEn: "Idiomatic Cantonese expressions",
    desc: "冇谓、阴功、大把世界：普通话冇一对一说法嘅地道表达，成句记，听粤语朗读。",
    descEn: "Expressions Mandarin has no one-to-one equivalent for, learned as whole phrases.",
    meta: "15 张表达卡",
  },
  {
    slug: "quiz",
    num: "04",
    title: "挑战 · 发音测验",
    titleEn: "Pronunciation quiz",
    desc: "快问快答，马上知道自己最容易错边度，答完有解释。",
    descEn: "Quick-fire questions with explanations, so you find your weak spots fast.",
    meta: "13 题",
  },
];

export default function Home() {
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
        <a className="nav-cta" href="/learn/quiz">今日开练 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>●</span> 粤语唔止一种读法</p>
          <h1>一字多音，<br /><em>唔好读错。</em></h1>
          <p className="intro">从一句话的语境，听懂一个字的变化。每日 5 分钟，认清粤语多音字同常见错字。</p>
          <p className="en intro-en">Hear how one character changes with context. Five minutes a day to master Cantonese polyphonic characters and common wrong characters.</p>
          <div className="hero-actions">
            <a className="primary-button" href="/learn/polyphonic">开始第一课 <span>→</span></a>
            <HeroSoundButton />
          </div>
          <div className="social-proof"><strong>3,280+</strong><span>个学习者今日已经醒目咗</span></div>
        </div>
        <div className="hero-stage" aria-label="行字多音示例">
          <div className="stamp">今日一字<br /><strong>01</strong></div>
          <div className="big-char">行</div>
          <div className="reading-card card-a"><b>haang4</b><span>行街 · 行路</span></div>
          <div className="reading-card card-b"><b>hong4</b><span>銀行 · 行家</span></div>
          <div className="connector c1" /><div className="connector c2" />
          <p className="stage-caption">同一个「行」字，<br />你读啱咗未？</p>
        </div>
      </section>

      <section className="ticker" aria-label="学习重点">
        <span>多音字</span><b>◆</b><span>正字辨析</span><b>◆</b><span>粤拼声调</span><b>◆</b><span>生活例句</span><b>◆</b><span>地道表达</span><b>◆</b><span>每日挑战</span>
      </section>

      <section className="units section" id="units">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark"><span>●</span> 学习单元</p>
            <h2>拣一个单元，<br />入去开始学。</h2>
            <p className="en">Pick a unit and start learning on its own page.</p>
          </div>
          <p>每个单元有自己嘅页面，入去就系嗰个单元嘅全部内容，学完可以跳去下一个单元，唔使喺首页一路碌落去。</p>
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
                开始单元 <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div className="brand"><span>粵</span> 粤字醒</div>
        <p>听得明，更要读得准、写得啱。</p>
        <a href="#top">返到上面 ↑</a>
      </footer>
    </main>
  );
}
