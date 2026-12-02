import { useState, useCallback, useMemo } from 'react';
import { chapters } from './data/chapters';
import { allExercises } from './data/exercises';
import { loadProgress, saveProgress } from './hooks/useStorage';
import { normalize, isCloseMatch } from './utils/normalize';
import { pointsFor, gradeOutOf20 } from './utils/scoring';
import Header from './components/layout/Header';
import Home from './screens/Home';
import Chapters from './screens/Chapters';
import Exercise from './screens/Exercise';
import Correction from './screens/Correction';
import ChapterResult from './screens/ChapterResult';
import './index.css';

const EXERCISES_PER_CHAPTER = 10;

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function findMatch(norm, synonyms) {
  for (const syn of synonyms) {
    const sn = normalize(syn.word);
    if (sn === norm || isCloseMatch(norm, syn.word)) return syn;
  }
  return null;
}

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [page, setPage] = useState('home');
  const [session, setSession] = useState(null);
  const [correction, setCorrection] = useState(null);
  const [chapterResult, setChapterResult] = useState(null);

  const generalNote = useMemo(() => {
    const ids = Object.keys(progress);
    if (!ids.length) return 0;
    const avg =
      ids.reduce((s, id) => s + (progress[id] ? progress[id].note : 0), 0) /
      ids.length;
    return Math.round(avg * 10) / 10;
  }, [progress]);

  const totalPoints = useMemo(
    () => Object.values(progress).reduce((s, p) => s + (p ? p.points : 0), 0),
    [progress]
  );
  const completedCount = useMemo(() => Object.keys(progress).length, [progress]);

  const startChapter = useCallback((chapterId) => {
    const list = shuffle(allExercises.filter((e) => e.chapterId === chapterId)).slice(0, EXERCISES_PER_CHAPTER);
    setSession({ chapterId, exerciseIds: list.map((e) => e.id), index: 0, answers: {}, scores: {} });
    setCorrection(null);
    setChapterResult(null);
    setPage('exercise');
  }, [allExercises]);

  const currentExercise = useMemo(() => {
    if (!session) return null;
    return allExercises.find((e) => e.id === session.exerciseIds[session.index]);
  }, [session, allExercises]);

  const isLastExercise = session ? session.index >= session.exerciseIds.length - 1 : false;

  const submitAnswer = useCallback((exerciseId, input) => {
    setSession((prev) => {
      if (!prev) return prev;
      const ex = allExercises.find((e) => e.id === exerciseId);
      if (!ex) return prev;
      const norm = normalize(input);
      if (!norm) return prev;
      const list = prev.answers[exerciseId] || [];
      if (list.some((a) => a.norm === norm)) return prev;
      const match = findMatch(norm, ex.synonyms);
      const entry = match ? { norm, input, ok: true, level: match.level, points: pointsFor(match.level) } : { norm, input, ok: false, level: null, points: 0 };
      const answers = { ...prev.answers, [exerciseId]: [...list, entry] };
      return { ...prev, answers };
    });
  }, [allExercises]);

  const deleteAnswer = useCallback((exerciseId, norm) => {
    setSession((prev) => {
      if (!prev) return prev;
      const answers = { ...prev.answers, [exerciseId]: (prev.answers[exerciseId] || []).filter((a) => a.norm !== norm) };
      return { ...prev, answers };
    });
  }, []);

  const finishExercise = useCallback((exerciseId) => {
    const ex = allExercises.find((e) => e.id === exerciseId);
    const list = session.answers[exerciseId] || [];
    const accepted = list.filter((a) => a.ok);
    const score = accepted.reduce((s, a) => s + (a.points || 0), 0);
    const maxScore = ex.synonyms.reduce((s, syn) => s + pointsFor(syn.level), 0);
    setCorrection({ exerciseId, chapterId: session.chapterId, target: ex.target, sentence: ex.sentence, accepted, rejected: list.filter((a) => !a.ok), score, maxScore, allSynonyms: ex.synonyms, foundCount: accepted.length, totalSynonyms: ex.synonyms.length });
    setSession((prev) => ({ ...prev, scores: { ...prev.scores, [exerciseId]: score } }));
    setPage('correction');
  }, [session, allExercises]);

  const nextExercise = useCallback(() => {
    setCorrection(null);
    setPage('exercise');
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.index >= prev.exerciseIds.length - 1) return prev;
      return { ...prev, index: prev.index + 1 };
    });
  }, []);

  const finishChapter = useCallback(() => {
    const ids = session.exerciseIds;
    let earned = 0, maxPossible = 0, found = 0;
    ids.forEach((id) => {
      earned += session.scores[id] || 0;
      const ex = allExercises.find((e) => e.id === id);
      maxPossible += ex.synonyms.reduce((s, syn) => s + pointsFor(syn.level), 0);
      found += (session.answers[id] || []).filter((a) => a.ok).length;
    });
    const result = { chapterId: session.chapterId, note: gradeOutOf20(earned, maxPossible), points: earned, maxPossible, found, total: ids.length, completedAt: Date.now() };
    setChapterResult(result);
    const updated = { ...progress, [session.chapterId]: result };
    setProgress(updated);
    saveProgress(updated);
    setPage('chapterResult');
  }, [session, progress, allExercises]);

  return (
    <>
      <Header chapters={chapters} generalNote={generalNote} totalPoints={totalPoints} completedCount={completedCount} totalChapters={chapters.length} onHome={() => setPage('home')} onChapters={() => setPage('chapters')} />
      <main className="app-main">
        {page === 'home' && <Home chapters={chapters} progress={progress} generalNote={generalNote} totalPoints={totalPoints} completedCount={completedCount} onStartChapter={startChapter} />}
        {page === 'chapters' && <Chapters chapters={chapters} progress={progress} onStartChapter={startChapter} />}
        {page === 'exercise' && currentExercise && <Exercise exercise={currentExercise} index={session.index + 1} total={session.exerciseIds.length} answers={session.answers[currentExercise.id] || []} onSubmit={submitAnswer} onDelete={deleteAnswer} onTimeUp={() => finishExercise(currentExercise.id)} />}
        {page === 'correction' && correction && <Correction correction={correction} index={session.index + 1} total={session.exerciseIds.length} isLast={isLastExercise} onNext={nextExercise} onFinishChapter={finishChapter} />}
        {page === 'chapterResult' && chapterResult && <ChapterResult result={chapterResult} onBackToChapters={() => { setPage('chapters'); setChapterResult(null); }} onHome={() => setPage('home')} />}
      </main>
    </>
  );
}
