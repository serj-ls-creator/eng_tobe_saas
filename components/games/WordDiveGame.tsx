'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronRight, Flame, Waves, X } from 'lucide-react';
import { TopBar } from '@/components/layout/TopBar';
import { WORD_DIVE_QUESTIONS, type WordDiveQuestion } from '@/data/games/word-dive';
import { addPoints } from '@/lib/add-points';
import { completeActivity, type ActivityResult } from '@/lib/complete-activity';
import { usePoints } from '@/lib/usePoints';

type DailyAccess = 'checking' | 'allowed' | 'blocked' | 'sign-in' | 'error';
type AnswerState = 'idle' | 'correct' | 'incorrect';
const ROUND_SIZE = 10;

function makeRound(): WordDiveQuestion[] {
  const shuffled = [...WORD_DIVE_QUESTIONS];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, ROUND_SIZE);
}

function normalizeAnswer(value: string) {
  return value.toLocaleLowerCase('en').trim().replace(/[’']/g, "'").replace(/[.!?]+$/g, '').replace(/\s+/g, ' ');
}

export function WordDiveGame() {
  const points = usePoints();
  const [dailyAccess, setDailyAccess] = useState<DailyAccess>('checking');
  const [questions, setQuestions] = useState<WordDiveQuestion[]>([]);
  const [answer, setAnswer] = useState('');
  const [answerState, setAnswerState] = useState<AnswerState>('idle');
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [activityResult, setActivityResult] = useState<ActivityResult | null>(null);
  const awardedRef = useRef(false);
  const initialStartRef = useRef(false);
  const currentQuestion = questions[index];

  const startGame = useCallback(async () => {
    setDailyAccess('checking');
    try {
      const response = await fetch('/api/games/daily-play', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameType: 'word-dive' }),
      });
      const access = await response.json();
      if (response.status === 401) {
        setDailyAccess('sign-in');
        return;
      }
      if (!response.ok) throw new Error(access.error || 'Could not check game access');
      if (!access.allowed) {
        setDailyAccess('blocked');
        return;
      }

      setQuestions(makeRound());
      setIndex(0);
      setScore(0);
      setAnswer('');
      setAnswerState('idle');
      setFinished(false);
      setActivityResult(null);
      awardedRef.current = false;
      setDailyAccess('allowed');
    } catch {
      setDailyAccess('error');
    }
  }, []);

  useEffect(() => {
    if (initialStartRef.current) return;
    initialStartRef.current = true;
    void startGame();
  }, [startGame]);

  const finishRound = useCallback(async (finalScore: number) => {
    if (awardedRef.current) return;
    awardedRef.current = true;
    setFinished(true);
    if (finalScore > 0) await addPoints(finalScore, 'word-dive');
    const result = await completeActivity();
    setActivityResult(result);
  }, []);

  const nextQuestion = () => {
    if (index === ROUND_SIZE - 1) {
      void finishRound(score);
      return;
    }
    setIndex((value) => value + 1);
    setAnswer('');
    setAnswerState('idle');
  };

  const handleSubmit = () => {
    if (!currentQuestion || answerState !== 'idle' || !answer.trim()) return;
    const correct = currentQuestion.acceptedAnswers.some((item) => normalizeAnswer(item) === normalizeAnswer(answer));
    const updatedScore = score + (correct ? 1 : 0);
    setAnswerState(correct ? 'correct' : 'incorrect');
    setScore(updatedScore);
  };

  const progress = Math.min(index + (answerState !== 'idle' || finished ? 1 : 0), ROUND_SIZE);

  return (
    <>
      <TopBar points={points} />
      <main className="content-shell activity-shell word-dive-game">
        <div className="mb-5">
          <Link href="/games" className="text-xs text-zinc-500 transition-colors hover:text-zinc-300">← Back to Games</Link>
        </div>
        <section className="section-hero mb-5 p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-theme"><Waves size={16} /> Vocabulary challenge</div>
          <h1 className="mb-1 text-3xl font-black text-white">Word Dive</h1>
          <p className="text-sm leading-6 text-zinc-300">Read the clue and enter one word or phrase that fits.</p>
        </section>

        {dailyAccess !== 'allowed' ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center">
            <h2 className="mb-2 text-xl font-bold text-white">
              {dailyAccess === 'checking' ? 'Loading game…' : dailyAccess === 'sign-in' ? 'Sign in to play' : dailyAccess === 'blocked' ? 'Free game used' : dailyAccess === 'error' ? 'Could not start the game' : ''}
            </h2>
            <p className="mb-5 text-sm leading-6 text-zinc-400">
              {dailyAccess === 'blocked' ? 'You have used your free Word Dive today. Come back tomorrow or get Premium to play again.' : dailyAccess === 'sign-in' ? 'Sign in to play Word Dive.' : dailyAccess === 'error' ? 'Please try again.' : 'Checking your game access.'}
            </p>
            {dailyAccess === 'sign-in' && <Link href="/auth/login" className="mb-3 block rounded-xl bg-theme px-5 py-3 font-bold text-black">Sign in</Link>}
            {dailyAccess === 'blocked' && <Link href="/premium" className="mb-3 block rounded-xl bg-theme px-5 py-3 font-bold text-black">Get Premium</Link>}
            {dailyAccess === 'error' && <button onClick={() => void startGame()} className="mb-3 w-full rounded-xl bg-theme px-5 py-3 font-bold text-black">Try again</button>}
            <Link href="/games" className="block rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 font-medium text-white">Back to Games</Link>
          </div>
        ) : finished ? (
          <div className="rounded-2xl border border-theme/30 bg-white/[0.04] p-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-theme-soft text-theme"><Waves size={28} /></div>
            <div className="mb-1 text-sm text-zinc-400">Round complete</div>
            <h2 className="mb-2 text-3xl font-black text-white">{score} / {ROUND_SIZE}</h2>
            <p className="mb-5 text-sm text-zinc-300">{score} {score === 1 ? 'point' : 'points'} earned</p>
            {activityResult && (
              <div className={`mb-5 flex items-center justify-between rounded-xl border px-4 py-3 ${activityResult.dailyActivities >= 4 ? 'border-yellow-400/30 bg-yellow-400/10' : 'border-white/10 bg-white/[0.04]'}`}>
                <span className="flex items-center gap-2 text-sm text-zinc-200"><Flame size={16} className="text-yellow-300" />{activityResult.dailyActivities >= 4 ? 'Daily streak completed' : 'Daily progress'}</span>
                <span className="text-sm font-bold text-theme">{Math.min(activityResult.dailyActivities, 4)}/4</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Link href="/games" className="rounded-xl bg-theme px-4 py-3 text-sm font-bold text-black">Back to Games</Link>
              <Link href="/home" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white">Home</Link>
            </div>
          </div>
        ) : currentQuestion ? (
          <div className="word-dive-question-card rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <div className="word-dive-progress mb-4 flex items-center justify-between text-xs text-zinc-400">
              <span>Question {index + 1} of {ROUND_SIZE}</span><span>{score} correct</span>
            </div>
            <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-theme transition-all" style={{ width: `${(progress / ROUND_SIZE) * 100}%` }} /></div>
            <div className="mb-3 inline-flex rounded-full bg-theme-soft px-3 py-1 text-xs font-semibold text-theme">{currentQuestion.label}</div>
            <h2 className="word-dive-prompt mb-5 text-lg font-semibold leading-7 text-white">{currentQuestion.prompt}</h2>
            <form onSubmit={(event) => { event.preventDefault(); handleSubmit(); }}>
              <input
                autoComplete="off"
                autoCapitalize="none"
                aria-label="Your answer"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                disabled={answerState !== 'idle'}
                placeholder="Type your answer"
                className="word-dive-answer mb-3 w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-base text-white placeholder:text-zinc-600 focus:border-theme focus:outline-none focus:ring-2 focus:ring-theme/20 disabled:opacity-70"
              />
              {answerState === 'idle' ? (
                <button type="submit" disabled={!answer.trim()} className="word-dive-submit w-full rounded-xl bg-theme px-5 py-3 font-bold text-black transition-opacity disabled:opacity-40">Check answer</button>
              ) : (
                <div className={`mb-4 rounded-xl border p-4 ${answerState === 'correct' ? 'border-emerald-400/30 bg-emerald-400/10' : 'border-rose-400/30 bg-rose-400/10'}`}>
                  <div className={`mb-1 flex items-center gap-2 font-semibold ${answerState === 'correct' ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {answerState === 'correct' ? <Check size={18} /> : <X size={18} />}{answerState === 'correct' ? 'Correct!' : `One answer: ${currentQuestion.acceptedAnswers[0]}`}
                  </div>
                  <p className="text-sm leading-5 text-zinc-300">{currentQuestion.explanation}</p>
                </div>
              )}
            </form>
            {answerState !== 'idle' && (
              <button onClick={nextQuestion} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 font-semibold text-white">{index === ROUND_SIZE - 1 ? 'See results' : 'Next question'} <ChevronRight size={18} /></button>
            )}
          </div>
        ) : null}
      </main>
    </>
  );
}
