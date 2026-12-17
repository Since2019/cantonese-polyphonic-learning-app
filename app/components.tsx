"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  words,
  mistakes,
  pronunciationTraps,
  lazySounds,
  expressions,
  lookalikes,
  quiz,
} from "./data";

export function useCantoneseAudio() {
  const [voiceNote, setVoiceNote] = useState("");
  const activeAudio = useRef<HTMLAudioElement | null>(null);

  function playCantonese(src: string) {
    activeAudio.current?.pause();
    const audio = new Audio(src);
    activeAudio.current = audio;
    void audio.play();
  }

  function findCantoneseVoice() {
    const voices = window.speechSynthesis.getVoices();
    const score = (voice: SpeechSynthesisVoice) => {
      const lang = voice.lang.toLowerCase().replace("_", "-");
      const name = voice.name.toLowerCase();
      if (lang.startsWith("yue")) return 4;
      if (lang === "zh-hk" || lang.startsWith("zh-hk-")) return 3;
      if (name.includes("cantonese") || name.includes("粵語") || name.includes("粵語")) return 2;
      if (name.includes("hong kong") || name.includes("香港")) return 1;
      return 0;
    };
    return voices
      .map((voice) => ({ voice, score: score(voice) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)[0]?.voice;
  }

  function loadVoices(): Promise<void> {
    return new Promise((resolve) => {
      if (window.speechSynthesis.getVoices().length > 0) {
        resolve();
        return;
      }
      const timer = window.setTimeout(resolve, 1500);
      window.speechSynthesis.addEventListener(
        "voiceschanged",
        () => {
          window.clearTimeout(timer);
          resolve();
        },
        { once: true },
      );
    });
  }

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    let cancelled = false;
    const report = async () => {
      await loadVoices();
      if (cancelled) return;
      const voice = findCantoneseVoice();
      setVoiceNote(
        voice
          ? `粵語語音已就緒：${voice.name}（${voice.lang}）`
          : "未檢測到粵語語音：請用 Chrome / Edge 打開，或在 Windows 設置裏添加「中文（香港）」語音包。冇粵語語音時唔會用普通話頂替。",
      );
    };
    void report();
    window.speechSynthesis.addEventListener("voiceschanged", report);
    return () => {
      cancelled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", report);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function speakExpression(text: string) {
    if (!("speechSynthesis" in window)) {
      setVoiceNote("呢個瀏覽器唔支持語音朗讀，請換 Chrome / Edge。");
      return;
    }
    await loadVoices();
    const voice = findCantoneseVoice();
    if (!voice) {
      // 冇粵語語音就唔讀，唔好用普通話頂替，讀錯仲衰過唔讀。
      setVoiceNote("未檢測到粵語語音，已停止朗讀（唔用普通話頂替）。請用 Chrome / Edge 打開，或在 Windows 設置 → 時間和語言 → 語音 裏添加「中文（香港）」語音包後刷新。");
      return;
    }
    window.speechSynthesis.cancel();
    activeAudio.current?.pause();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  return { playCantonese, speakExpression, voiceNote };
}

export function HeroSoundButton() {
  const { playCantonese } = useCantoneseAudio();
  return (
    <button className="sound-button" onClick={() => playCantonese("/audio/hero.mp3")}>
      ◖)) <span>聽聽粵語</span>
    </button>
  );
}

export function PolyphonicSection() {
  const [activeWord, setActiveWord] = useState(0);
  const { playCantonese } = useCantoneseAudio();
  const word = words[activeWord];
  return (
      <section className="lesson section" id="learn">
        <div className="section-heading">
          <div><p className="eyebrow dark"><span>●</span> 今日重點</p><h2>睇清語境，<br />自然讀得啱。</h2></div>
          <p>點選漢字，比較它在不同詞語裏的讀音。按小喇叭，還可以聽整組詞語。</p>
        </div>
        <div className="word-tabs" role="tablist" aria-label="選擇多音字">
          {words.map((item, index) => <button role="tab" aria-selected={activeWord === index} key={item.char} onClick={() => setActiveWord(index)}><span>{item.char}</span><small>0{index + 1}</small></button>)}
        </div>
        <div className="word-workbench">
          <div className="word-focus"><span className="focus-label">多音字檔案</span><strong>{word.char}</strong><p>{word.note}</p><p className="en en-light">{word.noteEn}</p></div>
          <div className="reading-list">
            {word.readings.map((reading, index) => (
              <article key={reading.jyutping}>
                <span className="reading-num">0{index + 1}</span>
                <div><p className="jyutping">{reading.jyutping}</p><h3>{reading.label}</h3><p>{reading.gloss}</p><p className="en">{reading.glossEn}</p></div>
                <div className="example"><span>例詞</span><b>{reading.example}</b></div>
                <button className="play" aria-label={`播放${reading.example}的粵語錄音`} onClick={() => playCantonese(reading.audio)}>▶</button>
              </article>
            ))}
          </div>
        </div>
      </section>
  );
}

export function MistakesSection() {
  const { playCantonese, speakExpression } = useCantoneseAudio();
  return (
      <section className="mistakes section" id="mistakes">
        <div className="section-heading light">
          <div><p className="eyebrow"><span>●</span> 眼利訓練</p><h2>唔好貪同音，<br />寫錯第二個字。</h2></div>
          <p>口語聽落一樣，寫出來未必一樣。認住字義，比死記字形更有效。</p>
        </div>
        <div className="mistake-grid">
          {mistakes.map((item, index) => <article key={item.title}>
            <div className="card-index">0{index + 1}</div><h3>{item.title}</h3>
            <p className="wrong"><span>×</span>{item.wrong}</p><p className="right"><span>✓</span>{item.right}</p>
            <p className="tip">{item.tip}</p><p className="en">{item.tipEn}</p>
          </article>)}
        </div>
        <div className="pronunciation-block">
          <div className="pronunciation-heading">
            <p><span>02</span> 讀音陷阱</p>
            <h3>望落熟口熟面，<br />開口先知讀錯。</h3>
          </div>
          <div className="trap-list">
            {pronunciationTraps.map((item) => <article key={item.char}>
              <button className="trap-char" onClick={() => playCantonese(item.audio)} aria-label={`播放${item.char}字粵語例詞`}>
                {item.char}<small>{item.traditional === item.char ? "" : `繁：${item.traditional}`}</small>
              </button>
              <div className="trap-copy">
                <p className="trap-jyutping">{item.jyutping}</p>
                <h4>{item.example}</h4>
                <p>{item.reminder}</p><p className="en en-light">{item.reminderEn}</p>
              </div>
              <button className="trap-play" onClick={() => playCantonese(item.audio)} aria-label={`聽${item.example}的粵語錄音`}>▶</button>
            </article>)}
          </div>
        </div>

        <div className="lookalike-block">
          <div className="pronunciation-heading">
            <p><span>03</span> 形近字辨音</p>
            <h3>樣子差唔多，<br />讀音唔好撈亂。</h3>
            <p className="lazy-note">普通話同音嘅字，粵語往往分得清清楚楚。撳▶聽粵語朗讀。</p>
          </div>
          <div className="lookalike-grid">
            {lookalikes.map((pair) => <article key={pair.a.word + pair.b.word}>
              {[pair.a, pair.b].map((item) => <div className="lookalike-row" key={item.word}>
                <span className="lookalike-char">{item.char}</span>
                <div className="lookalike-copy">
                  <h4>{item.word} <small>{item.wordJyutping}</small></h4>
                  <p>{item.meaning}</p><p className="en en-light">{item.meaningEn}</p>
                </div>
                <button className="trap-play" onClick={() => speakExpression(item.word)} aria-label={`聽${item.word}的粵語朗讀`}>▶</button>
              </div>)}
              <p className="lookalike-note">{pair.note}<span className="en en-light">{pair.noteEn}</span></p>
            </article>)}
          </div>
        </div>
        <div className="lazy-block">
          <div className="lazy-heading">
            <p><span>04</span> 懶音對照</p>
            <h3>講快可以，<br />咬字都要清。</h3>
            <p className="lazy-note">口音會隨地區和世代變化；這裏以朗讀、播音時較完整的粵拼作練習目標。</p>
          </div>
          <div className="lazy-list">
            <div className="lazy-labels"><span>字詞</span><span>完整讀音</span><span>常見省音</span></div>
            {lazySounds.map((item) => <article key={item.word}>
              <div className="lazy-word"><small>{item.pattern}</small><strong>{item.word}</strong></div>
              <p className="standard"><span>✓</span>{item.standard}</p>
              <p className="casual"><span>→</span>{item.casual}</p>
              <p className="mouth-tip">{item.tip}<span className="en">{item.tipEn}</span></p>
            </article>)}
          </div>
        </div>
      </section>
  );
}

export function ExpressionsSection({ level }: { level?: number }) {
  const { speakExpression, voiceNote } = useCantoneseAudio();
  return (
      <section className="expressions section" id="expressions">
        <div className="section-heading">
          <div><p className="eyebrow dark"><span>●</span> 地道表達</p><h2>普通話冇呢句，<br />粵語一講就明。</h2></div>
          <p>冇謂、陰功呢類說法，普通話冇一對一嘅詞，要成句記。每張卡有粵拼、普通話意思同例句，按喇叭聽粵語朗讀（用設備嘅粵語語音）。</p>
          {voiceNote && <p className="voice-note" role="status">{voiceNote}</p>}
        </div>
        <div className="expression-grid">
          {expressions.filter((item) => !level || item.level === level).sort((a, b) => a.rank - b.rank).map((item, index) => <article key={item.phrase}>
            <div className="expression-top"><span className="card-index">{String(index + 1).padStart(2, "0")}</span><span className="register">{item.register}</span></div>
            <h3>{item.phrase}</h3>
            <p className="expression-jyutping">{item.jyutping}</p>
            <p className="written">{item.written}</p>
            <p className="meaning">{item.meaning}</p><p className="en meaning-en">{item.meaningEn}</p>
            <div className="expression-example">
              <b>{item.example}</b>
              <span>{item.exampleGloss}</span><span className="en">{item.exampleGlossEn}</span>
            </div>
            <p className="expression-note">{item.note}<span className="en">{item.noteEn}</span></p>
            <button className="expression-play" onClick={() => speakExpression(item.example)} aria-label={`聽${item.phrase}例句的粵語朗讀`}>▶ 聽例句</button>
          </article>)}
        </div>
      </section>
  );
}

export function QuizSection() {
  const [question, setQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const current = quiz[question];
  const progress = useMemo(
    () => Math.round(((question + (selected !== null ? 1 : 0)) / quiz.length) * 100),
    [question, selected],
  );

  function choose(index: number) {
    if (selected !== null) return;
    setSelected(index);
    if (index === current.answer) setScore((value) => value + 1);
  }

  function nextQuestion() {
    if (question === quiz.length - 1) {
      setFinished(true);
      return;
    }
    setQuestion((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setQuestion(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
      <section className="quiz-section section" id="quiz">
        <div className="quiz-intro"><p className="eyebrow dark"><span>●</span> 發音挑戰</p><h2>你有幾醒？</h2><p>快問快答，馬上知道自己最容易錯邊度。</p><div className="quiz-mark">粵<br />字<br />醒</div></div>
        <div className="quiz-card">
          {finished ? <div className="result">
            <span className="result-icon">醒</span><p className="eyebrow dark">挑戰完成</p><h3>{score} / {quiz.length}</h3><p>{score === quiz.length ? "全中！你對粵語字音好敏感。" : "有進步空間，返去温多次就穩陣。"}</p><button className="primary-button" onClick={restart}>再試一次 <span>↻</span></button>
          </div> : <>
            <div className="quiz-meta"><span>問題 {question + 1} / {quiz.length}</span><span>{progress}%</span></div>
            <div className="progress"><i style={{ width: `${progress}%` }} /></div>
            <h3>{current.prompt}</h3><p className="en quiz-prompt-en">{current.promptEn}</p>
            <div className="options">
              {current.options.map((option, index) => {
                const state = selected === null ? "" : index === current.answer ? "correct" : index === selected ? "wrong-answer" : "dim";
                return <button className={state} key={option} onClick={() => choose(index)} disabled={selected !== null}><span>{String.fromCharCode(65 + index)}</span>{option}<b>{state === "correct" ? "✓" : state === "wrong-answer" ? "×" : ""}</b></button>;
              })}
            </div>
            {selected !== null && <div className={`feedback ${selected === current.answer ? "good" : "try"}`}><strong>{selected === current.answer ? "答啱咗！" : "差少少！"}</strong><span>{current.explain}<span className="en">{current.explainEn}</span></span><button onClick={nextQuestion}>{question === quiz.length - 1 ? "睇成績" : "下一題"} →</button></div>}
          </>}
        </div>
      </section>
  );
}
