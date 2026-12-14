import { useEffect, useMemo, useState } from "react";
import { UNITS } from "../content";
import { WORDS, type DeckWord } from "../content/vocab";
import { unitTitle, useI18n } from "../i18n";
import {
  KNOWN_BOX,
  vocabStats,
  wordQueue,
  wordStatus,
  type Grade,
} from "../lib/vocab";
import type { Progress } from "../lib/types";
import { BridgeGuide } from "./BridgeGuide";

interface Props {
  progress: Progress;
  onGrade: (word: string, g: Grade) => void;
  /** проверка «слова в контексте» по изученным наборам */
  onQuiz: () => void;
}

const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

function speak(text: string) {
  if (!canSpeak) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** Пример с выделенным словом. */
function Example({ w }: { w: DeckWord }) {
  const re = new RegExp(`(\\b${w.word}\\w*)`, "i");
  const parts = w.example.split(re);
  return (
    <p className="vexample">
      {parts.map((s, i) =>
        re.test(s) ? <mark key={i}>{s}</mark> : <span key={i}>{s}</span>,
      )}
    </p>
  );
}

/** Vocabulary 2.0: карточки с интервальным повторением, произношение, весь словарь по наборам. */
export function Vocab({ progress, onGrade, onQuiz }: Props) {
  const { lang, t } = useI18n();
  const stats = vocabStats(progress);
  const [session, setSession] = useState<DeckWord[] | null>(null);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [again, setAgain] = useState(0);
  const [filter, setFilter] = useState<"all" | "new" | "learning" | "known">(
    "all",
  );
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"cards" | "bridge">("cards");
  const queue = useMemo(() => wordQueue(progress), [progress]);

  const start = () => {
    setSession(queue);
    setI(0);
    setFlipped(false);
    setAgain(0);
  };

  const w = session?.[i];
  const grade = (g: Grade) => {
    if (!w || !session) return;
    onGrade(w.word, g);
    // «не помню» — слово вернётся в конце этой же сессии
    if (g === "again") {
      setSession([...session, w]);
      setAgain((a) => a + 1);
    }
    setI((x) => x + 1);
    setFlipped(false);
  };

  useEffect(() => {
    if (!w) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === " ") {
        e.preventDefault();
        setFlipped(true);
      }
      if (flipped && e.key === "1") grade("again");
      if (flipped && e.key === "2") grade("hard");
      if (flipped && e.key === "3") grade("good");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sets = UNITS.v;
  const q = query.trim().toLowerCase();
  const visible = WORDS.filter(
    (x) =>
      (filter === "all" || wordStatus(progress.words[x.word]) === filter) &&
      (!q || x.word.includes(q) || x.ru.toLowerCase().includes(q)),
  );

  return (
    <main className="page vocab">
      <h1 className="ptitle">{t("vocabTitle")}</h1>
      <div className="tabs" role="tablist">
        <button
          role="tab"
          aria-selected={tab === "cards"}
          onClick={() => setTab("cards")}
        >
          {t("vocabTabCards")}
        </button>
        <button
          role="tab"
          aria-selected={tab === "bridge"}
          onClick={() => setTab("bridge")}
        >
          English Bridge
        </button>
      </div>
      {tab === "bridge" ? (
        <>
          <p className="mut lead">{t("bridgeText")}</p>
          <BridgeGuide />
        </>
      ) : (
        <>
          <p className="mut lead">{t("vocabText")}</p>

          {session && w ? (
            <section className="box flash" aria-live="polite">
              <div className="row">
                <span className="mut small">
                  {t("vocabCardN", {
                    a: Math.min(i + 1, session.length),
                    b: session.length,
                  })}
                </span>
                <span
                  className={`lvl l${wordStatus(progress.words[w.word]) === "known" ? 1 : wordStatus(progress.words[w.word]) === "learning" ? 2 : 3}`}
                >
                  {t(`vst_${wordStatus(progress.words[w.word])}`)}
                </span>
              </div>
              <div className="meter">
                <i style={{ width: `${(i / session.length) * 100}%` }} />
              </div>
              <div className="fword">
                <h2>{w.word}</h2>
                {canSpeak && (
                  <button
                    className="speak"
                    onClick={() => speak(w.word)}
                    aria-label={t("vocabListen")}
                    title={t("vocabListen")}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 9 H8 L13 5 V19 L8 15 H4Z M16 9 C17.5 10.5 17.5 13.5 16 15 M18.5 6.5 C21.5 9.5 21.5 14.5 18.5 17.5" />
                    </svg>
                  </button>
                )}
              </div>
              <Example w={w} />
              {flipped ? (
                <>
                  <div className="fback">
                    <b>{w.ru}</b>
                    <span className="mut">{w.en}</span>
                  </div>
                  <div className="grades">
                    <button className="btn alt" onClick={() => grade("again")}>
                      {t("vgAgain")}
                      <small>1</small>
                    </button>
                    <button className="btn alt" onClick={() => grade("hard")}>
                      {t("vgHard")}
                      <small>2</small>
                    </button>
                    <button className="btn" onClick={() => grade("good")}>
                      {t("vgGood")}
                      <small>3</small>
                    </button>
                  </div>
                </>
              ) : (
                <button className="btn wide" onClick={() => setFlipped(true)}>
                  {t("vocabShow")}
                </button>
              )}
            </section>
          ) : session ? (
            <section className="box flash done">
              <h2>{t("vocabSessionDone")}</h2>
              <p className="mut">
                {t("vocabSessionStats", {
                  n: session.length - again,
                  a: again,
                })}
              </p>
              <div className="acts">
                <button className="btn" onClick={onQuiz}>
                  {t("vocabQuiz")}
                </button>
                <button className="btn alt" onClick={() => setSession(null)}>
                  {t("vocabToList")}
                </button>
              </div>
            </section>
          ) : (
            <section className="box vstart">
              <div className="vstats">
                <div>
                  <b>{stats.due}</b>
                  <span className="mut small">{t("vocabDue")}</span>
                </div>
                <div>
                  <b>{queue.length - stats.due}</b>
                  <span className="mut small">{t("vocabNewToday")}</span>
                </div>
                <div>
                  <b>{stats.learning}</b>
                  <span className="mut small">{t("vst_learning")}</span>
                </div>
                <div>
                  <b>{stats.known}</b>
                  <span className="mut small">{t("vst_known")}</span>
                </div>
              </div>
              <div className="acts">
                {queue.length > 0 ? (
                  <button className="btn" onClick={start}>
                    {t("vocabStart", { n: queue.length })}
                  </button>
                ) : (
                  <p className="mut">{t("vocabAllDone")}</p>
                )}
                <button className="btn alt" onClick={onQuiz}>
                  {t("vocabQuiz")}
                </button>
              </div>
            </section>
          )}

          <section className="box">
            <div className="row vfilters">
              <h3>{t("vocabAll", { n: WORDS.length })}</h3>
              <input
                className="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("vocabSearch")}
                aria-label={t("vocabSearch")}
              />
            </div>
            <div className="seg four" role="group">
              {(["all", "new", "learning", "known"] as const).map((f) => (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {t(f === "all" ? "vocabAllShort" : `vst_${f}`)}
                </button>
              ))}
            </div>
            {sets.map((u) => {
              const ws = visible.filter((x) => x.set === u.id);
              if (!ws.length) return null;
              const known = WORDS.filter(
                (x) =>
                  x.set === u.id &&
                  (progress.words[x.word]?.box ?? 0) >= KNOWN_BOX,
              ).length;
              return (
                <div key={u.id} className="vset">
                  <div className="row">
                    <h4>{unitTitle(lang, u)}</h4>
                    <span className="mut small">
                      {t("vocabKnownOf", { a: known, b: 8 })}
                    </span>
                  </div>
                  <ul className="wlist">
                    {ws.map((x) => {
                      const st = wordStatus(progress.words[x.word]);
                      return (
                        <li key={x.word} className={st}>
                          <button
                            className="wbtn"
                            onClick={() => speak(x.word)}
                            disabled={!canSpeak}
                            title={canSpeak ? t("vocabListen") : undefined}
                          >
                            <b>{x.word}</b>
                          </button>
                          <span>{x.ru}</span>
                          <i
                            className="wdot"
                            title={t(`vst_${st}`)}
                            aria-label={t(`vst_${st}`)}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </section>
        </>
      )}
    </main>
  );
}
