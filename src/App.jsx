import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { quizCountries as countries } from "./quizData.js";

const GlobeBoard = lazy(() => import("./GlobeBoard.jsx"));

function Landmark({ symbol }) {
  switch (symbol) {
    case "fuji":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="84" cy="21" r="13" fill="#ffcf33" />
          <path d="M16 80 L47 30 L78 80 Z" fill="#ffffff" />
          <path d="M47 30 L59 54 L42 50 Z" fill="#dcecff" />
          <path d="M75 38 L92 84 L58 84 Z" fill="#e33c5f" />
          <path d="M69 55 H88 M66 68 H93" stroke="#fff8c8" strokeWidth="5" />
        </svg>
      );
    case "eiffel":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M60 15 L31 86 H89 Z M45 52 H75 M39 68 H81 M60 15 V86" fill="none" stroke="#fff4a6" strokeWidth="7" />
          <circle cx="28" cy="26" r="12" fill="#ff5d8f" />
        </svg>
      );
    case "pyramid":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="91" cy="21" r="14" fill="#ffd247" />
          <path d="M16 84 L45 34 L74 84 Z" fill="#ffe29b" />
          <path d="M49 84 L76 43 L103 84 Z" fill="#f9c766" />
          <path d="M45 34 L45 84" stroke="#d99f38" strokeWidth="4" />
        </svg>
      );
    case "redeemer":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="86" cy="22" r="13" fill="#ffd73d" />
          <path d="M58 27 C43 43 43 68 58 83 C73 68 73 43 58 27Z" fill="#e9fff0" />
          <path d="M58 36 V74 M39 53 H77" stroke="#52a85d" strokeWidth="6" />
        </svg>
      );
    case "taj":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M25 80 H95 V57 C88 43 72 43 60 57 C48 43 32 43 25 57Z" fill="#fff1cf" />
          <path d="M35 57 C35 39 45 29 60 22 C75 29 85 39 85 57" fill="#fff8e7" />
          <circle cx="60" cy="20" r="8" fill="#ffd35b" />
          <path d="M31 80 V91 M60 80 V91 M89 80 V91" stroke="#d5883d" strokeWidth="6" />
        </svg>
      );
    case "opera":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="92" cy="23" r="13" fill="#ffd94d" />
          <path d="M24 77 C37 43 52 43 60 77 C68 43 84 43 96 77" fill="none" stroke="#ffffff" strokeWidth="9" />
          <path d="M20 82 H101" stroke="#ffffff" strokeWidth="7" />
        </svg>
      );
    case "liberty":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M56 24 H74 L69 39 V78 H61 V39 Z" fill="#d9fff7" />
          <path d="M45 79 H86 V89 H45Z" fill="#d9fff7" />
          <path d="M64 14 L75 24 H53Z" fill="#ffe45e" />
          <path d="M29 35 C43 20 61 16 83 22" stroke="#ffffff" strokeWidth="6" fill="none" />
        </svg>
      );
    case "palace":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M19 55 L60 29 L101 55" fill="none" stroke="#ffdb63" strokeWidth="8" />
          <path d="M26 55 H94 V82 H26Z" fill="#fff1cf" />
          <path d="M36 82 V58 M54 82 V58 M72 82 V58 M90 82 V58" stroke="#4ea35f" strokeWidth="6" />
          <circle cx="91" cy="22" r="12" fill="#ffd84c" />
        </svg>
      );
    case "wall":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="88" cy="22" r="12" fill="#ffd84c" />
          <path d="M12 74 C30 48 46 71 62 49 C77 29 91 44 108 30" fill="none" stroke="#fff1b8" strokeWidth="10" />
          <path d="M18 78 C36 54 50 76 67 54 C81 38 94 50 108 38" fill="none" stroke="#d88935" strokeWidth="5" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M50 86 H80 L75 27 H55Z" fill="#fff1cf" />
          <circle cx="65" cy="28" r="15" fill="#fff9df" stroke="#ffcf53" strokeWidth="6" />
          <path d="M65 28 V18 M65 28 L74 33" stroke="#2c6b9e" strokeWidth="4" />
          <path d="M46 86 H84" stroke="#fff1cf" strokeWidth="8" />
        </svg>
      );
    case "colosseum":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="90" cy="22" r="12" fill="#ffd84c" />
          <path d="M20 82 C23 48 39 36 61 36 C84 36 100 48 103 82Z" fill="#ffe0a6" />
          <path d="M31 82 V61 M49 82 V56 M67 82 V56 M85 82 V61" stroke="#b87843" strokeWidth="7" />
        </svg>
      );
    case "temple":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M20 55 L60 28 L100 55Z" fill="#ffd45a" />
          <path d="M25 58 H95 V78 H25Z" fill="#fff3cf" />
          <path d="M35 78 V58 M50 78 V58 M65 78 V58 M80 78 V58" stroke="#4c9b64" strokeWidth="6" />
          <circle cx="91" cy="23" r="12" fill="#ffcf33" />
        </svg>
      );
    case "windmill":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <path d="M52 85 H78 L73 45 H57Z" fill="#fff2d0" />
          <path d="M65 44 L65 16 M65 44 L91 44 M65 44 L65 72 M65 44 L39 44" stroke="#ffffff" strokeWidth="8" />
          <circle cx="65" cy="44" r="7" fill="#ffd84c" />
        </svg>
      );
    case "dome":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="90" cy="22" r="12" fill="#ffd84c" />
          <path d="M30 76 H90 V56 C82 38 68 30 60 30 C52 30 38 38 30 56Z" fill="#fff1cf" />
          <path d="M42 76 V56 M60 76 V45 M78 76 V56" stroke="#6aa7d9" strokeWidth="6" />
        </svg>
      );
    case "savanna":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="86" cy="24" r="15" fill="#ffd84c" />
          <path d="M20 80 C40 64 63 65 100 80" fill="none" stroke="#fff0ad" strokeWidth="9" />
          <path d="M46 78 L59 41 L72 78 M52 59 H66" stroke="#7a8f32" strokeWidth="7" fill="none" />
        </svg>
      );
    case "forest":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="91" cy="23" r="12" fill="#ffd84c" />
          <path d="M25 78 L40 42 L55 78ZM47 82 L64 34 L81 82ZM72 78 L88 45 L104 78Z" fill="#dcffd0" />
          <path d="M40 78 V88 M64 78 V90 M88 78 V88" stroke="#7b6535" strokeWidth="5" />
        </svg>
      );
    case "wave":
    case "reef":
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="91" cy="23" r="12" fill="#ffd84c" />
          <path d="M18 70 C31 54 44 84 57 68 C70 52 83 84 102 65" fill="none" stroke="#ffffff" strokeWidth="8" />
          <path d="M27 83 C42 69 56 91 72 76 C83 66 92 77 101 73" fill="none" stroke="#9bf5ff" strokeWidth="6" />
        </svg>
      );
    case "tower":
    case "mountain":
    case "sun":
    default:
      return (
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <circle cx="88" cy="23" r="13" fill="#ffd94d" />
          <path d="M14 82 L41 44 L57 82 Z" fill="#ffffff" />
          <path d="M43 82 L71 33 L102 82 Z" fill="#dff6ff" />
          <path d="M71 33 L78 52 L63 49 Z" fill="#ffffff" />
        </svg>
      );
  }
}

function CountryShape({ country, className = "" }) {
  return (
    <svg className={`country-shape ${className}`} viewBox="0 0 120 92" aria-hidden="true">
      <defs>
        <clipPath id={`clip-${country.id}`}>
          <path d={country.path} />
        </clipPath>
      </defs>
      <path className="country-shape-fill" d={country.path} fill="var(--piece-color)" />
      <g clipPath={`url(#clip-${country.id})`}>
        <rect width="120" height="92" fill="var(--piece-color)" opacity="0.2" />
        <Landmark symbol={country.symbol} />
      </g>
      <path className="country-shape-outline" d={country.path} />
    </svg>
  );
}

function CountryPiece({ country, placed, active, selected, onDragStart, onClick }) {
  return (
    <button
      className={`country-piece ${placed ? "is-placed" : ""} ${active ? "is-active" : ""} ${selected ? "is-selected" : ""}`}
      draggable={!placed}
      onDragStart={(event) => onDragStart(event, country.id)}
      onClick={() => onClick(country.id)}
      style={{ "--piece-color": country.color }}
      type="button"
    >
      <span className="piece-art">
        <CountryShape country={country} />
      </span>
      <span className="piece-name">{country.name}</span>
    </button>
  );
}

function hashString(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(values, seed) {
  const result = [...values];
  let state = seed || 1;
  for (let index = result.length - 1; index > 0; index -= 1) {
    state = Math.imul(state ^ (state >>> 15), 1 | state);
    state ^= state + Math.imul(state ^ (state >>> 7), 61 | state);
    const random = ((state ^ (state >>> 14)) >>> 0) / 4294967296;
    const swapIndex = Math.floor(random * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createShuffleSeed() {
  const cryptoValue = window.crypto?.getRandomValues?.(new Uint32Array(1))?.[0] || 0;
  return (Date.now() ^ cryptoValue ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
}

function createQuestionOrder() {
  return seededShuffle(countries, createShuffleSeed());
}

function buildAnswerOptions(country, round) {
  const distractors = countries
    .filter((candidate) => candidate.id !== country.id && candidate.capital !== country.capital)
    .map((candidate) => candidate.capital);
  const options = seededShuffle(distractors, hashString(`${country.id}-${round}-distractors`)).slice(0, 2);
  const correctIndex = (hashString(`${country.id}-${round}-correct`) + 1) % 3;
  options.splice(correctIndex, 0, country.capital);
  return options;
}

export function App() {
  const [questionCountries, setQuestionCountries] = useState(createQuestionOrder);
  const [round, setRound] = useState(0);
  const [placedId, setPlacedId] = useState(null);
  const [selectedPieceId, setSelectedPieceId] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(2450);
  const [streak, setStreak] = useState(5);
  const [seconds, setSeconds] = useState(88);
  const [hints, setHints] = useState(3);
  const [hintVisible, setHintVisible] = useState(false);
  const [difficulty, setDifficulty] = useState("보통");
  const [soundOn, setSoundOn] = useState(true);
  const [zoom, setZoom] = useState(1);

  const current = questionCountries[round % questionCountries.length];
  const solvedIds = useMemo(
    () => questionCountries.slice(0, round).map((country) => country.id),
    [questionCountries, round],
  );
  const answerOptions = useMemo(() => buildAnswerOptions(current, round), [current, round]);
  const trayCountries = useMemo(() => {
    const extras = seededShuffle(
      countries.filter((country) => country.id !== current.id),
      hashString(`${current.id}-${round}-tray`),
    ).slice(0, 7);
    return seededShuffle([current, ...extras], hashString(`${current.id}-${round}-tray-order`));
  }, [current, round]);
  const placedCorrectly = placedId === current.id;
  const isCorrect = answer === current.capital;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  function handleDragStart(event, id) {
    setSelectedPieceId(id);
    event.dataTransfer.setData("countryId", id);
  }

  function handlePieceClick(id) {
    setSelectedPieceId(id);
    setPlacedId(null);
    setAnswer(null);
  }

  function handlePlaceCountry(id) {
    setPlacedId(id);
    setSelectedPieceId(id);
    setAnswer(null);
  }

  function chooseAnswer(option) {
    if (answer) return;
    setAnswer(option);
    if (option === current.capital) {
      setScore((value) => value + 150 + Math.max(seconds, 0));
      setStreak((value) => value + 1);
    } else {
      setStreak(0);
    }
  }

  function nextRound() {
    setRound((value) => (value + 1) % questionCountries.length);
    setPlacedId(null);
    setSelectedPieceId(null);
    setAnswer(null);
    setHintVisible(false);
    setSeconds(difficulty === "쉬움" ? 110 : difficulty === "어려움" ? 65 : 88);
  }

  function restart() {
    setQuestionCountries(createQuestionOrder());
    setRound(0);
    setPlacedId(null);
    setSelectedPieceId(null);
    setAnswer(null);
    setScore(2450);
    setStreak(5);
    setHints(3);
    setHintVisible(false);
    setSeconds(88);
    setZoom(1);
  }

  function useHint() {
    if (hints === 0) return;
    setHints((value) => value - 1);
    setHintVisible(true);
    setScore((value) => Math.max(0, value - 50));
  }

  return (
    <main className="game-shell">
      <header className="top-bar">
        <div className="brand">
          <div className="brand-globe" aria-hidden="true">地</div>
          <div>
            <h1>세계 퀴즈</h1>
            <p>지도 퍼즐로 나라와 수도를 익혀요</p>
          </div>
        </div>
        <div className="stats" aria-label="게임 상태">
          <div><strong>{score.toLocaleString()}</strong><span>점수</span></div>
          <div><strong>x{streak}</strong><span>콤보</span></div>
          <div><strong>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong><span>남은 시간</span></div>
        </div>
        <div className="top-actions">
          <button type="button" onClick={useHint}>힌트 <b>{hints}</b></button>
          <button type="button" onClick={() => setSoundOn((value) => !value)}>사운드 {soundOn ? "ON" : "OFF"}</button>
          <button type="button" onClick={restart} aria-label="다시 시작">다시</button>
        </div>
      </header>

      <section className="mission-strip">
        <div className="mission-copy">
          <span>현재 미션</span>
          <strong>{current.name} 조각을 지도에 놓고 수도를 선택하세요</strong>
        </div>
        <div className="round-track">
          <span>라운드 {round + 1} / {questionCountries.length}</span>
          <div className="progress-meter" aria-hidden="true">
            <span style={{ width: `${((round + 1) / questionCountries.length) * 100}%` }} />
          </div>
        </div>
        <label>
          난이도
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
            <option>쉬움</option>
            <option>보통</option>
            <option>어려움</option>
          </select>
        </label>
      </section>

      <nav className="region-tabs" aria-label="지역 필터">
        {["전체", "아시아", "아프리카", "유럽", "아메리카", "오세아니아"].map((region) => (
          <button className={region === current.region ? "active" : ""} key={region} type="button">{region}</button>
        ))}
      </nav>

      <section className="play-layout">
        <div className="atlas-board">
          <div className="map-toolbar" aria-label="지도 확대">
            <button type="button" onClick={() => setZoom((value) => Math.min(1.18, value + 0.06))}>+</button>
            <button type="button" onClick={() => setZoom((value) => Math.max(0.9, value - 0.06))}>-</button>
            <button type="button" onClick={() => setZoom(1)}>중앙</button>
          </div>
          <Suspense fallback={<div className="globe-stage globe-loading">3D 지구본을 불러오는 중...</div>}>
            <GlobeBoard
              countries={countries}
              current={current}
              solvedIds={solvedIds}
              selectedPieceId={selectedPieceId}
              placedCorrectly={placedCorrectly}
              placedId={placedId}
              onPlaceCountry={handlePlaceCountry}
              zoom={zoom}
              setZoom={setZoom}
            />
          </Suspense>
        </div>

        <aside className="quiz-panel">
          <div className="country-card" style={{ "--piece-color": current.color }}>
            <span>현재 나라</span>
            <strong>{current.name}</strong>
            <div className="mini-piece" style={{ "--piece-color": current.color }}>
              <CountryShape country={current} />
            </div>
          </div>

          <div className="question">
            <span>수도 퀴즈</span>
            <h2>{current.name}의 수도는?</h2>
          </div>

          <div className="answers">
            {answerOptions.map((option, index) => {
              const state = answer && option === current.capital ? "correct" : answer === option ? "wrong" : "";
              return (
                <button
                  className={state}
                  disabled={Boolean(answer)}
                  key={`${option}-${index}`}
                  onClick={() => chooseAnswer(option)}
                  type="button"
                >
                  <b>{String.fromCharCode(65 + index)}</b>
                  {option}
                </button>
              );
            })}
          </div>

          <div className="feedback" aria-live="polite">
            {!selectedPieceId && !placedId && !answer && "수도를 먼저 맞히거나, 나라 조각을 지도 위 목표 위치에 놓아보세요."}
            {selectedPieceId && !placedId && !answer && `${countries.find((country) => country.id === selectedPieceId)?.name} 조각이 선택됐어요.`}
            {placedId && !placedCorrectly && "그 조각은 이번 미션의 나라가 아니에요. 다른 조각을 찾아보세요."}
            {placedCorrectly && !answer && "좋아요. 이제 수도를 골라보세요."}
            {answer && isCorrect && "정답입니다. 다음 문제로 넘어갈 수 있어요."}
            {answer && !isCorrect && `아쉬워요. 정답은 ${current.capital}입니다.`}
          </div>

          {hintVisible && <p className="hint-note">{current.hint}</p>}

          <button className="next-button" disabled={!answer} onClick={nextRound} type="button">
            다음 문제로
          </button>
        </aside>
      </section>

      <section className="piece-tray" aria-label="드래그할 나라 조각">
        <div>
          <strong>나라 조각</strong>
          <span>탭해서 선택하고 지구본에 올려보세요</span>
        </div>
        <div className="pieces">
          {trayCountries.map((country) => (
            <CountryPiece
              active={country.id === current.id}
              country={country}
              key={country.id}
              onClick={handlePieceClick}
              onDragStart={handleDragStart}
              placed={placedCorrectly && country.id === current.id}
              selected={selectedPieceId === country.id}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
