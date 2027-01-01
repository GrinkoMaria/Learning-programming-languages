'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import CodeEditor from '@/components/CodeEditor';
import lesson1 from '@/data/lessons/cpp/01-intro.json';
import lesson2 from '@/data/lessons/cpp/02-iostream.json';
import lesson3 from '@/data/lessons/cpp/03-main.json';
import lesson4 from '@/data/lessons/cpp/04-semicolon.json';
import lesson5 from '@/data/lessons/cpp/05-newline.json';
import lesson6 from '@/data/lessons/cpp/06-comments.json';
import lesson7 from '@/data/lessons/cpp/07-review.json';
import lesson8 from '@/data/lessons/cpp/08-final-review.json';
import lesson9 from '@/data/lessons/cpp/09-numeric-variables.json';
import lesson10 from '@/data/lessons/cpp/10-float.json';

type Option = { text: string; correct: boolean };
type Step = {
  id: string;
  type: 'choice' | 'fill' | 'code';
  question: string;
  code?: string;
  options?: Option[];
  starterCode?: string;
  expectedOutput?: string;
  explain?: string;
};

type SavedState = {
  index: number;
  selected: number | null;
  checked: boolean;
  isCorrect: boolean;
  xp: number;
  userCode: string;
};

const lessons: Record<string, typeof lesson1> = {
  '1': lesson1,
  '2': lesson2,
  '3': lesson3,
  '4': lesson4,
  '5': lesson5,
  '6': lesson6,
  '7': lesson7,
  '8': lesson8,
  '9': lesson9,
  '10': lesson10,
};

export default function LessonPlayer({ lessonId = '1' }: { lessonId?: string }) {
  const lesson = lessons[lessonId] || lesson1;
  const steps = lesson.steps as Step[];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [xp, setXp] = useState(0);
  const [userCode, setUserCode] = useState('');

  const step = steps[index];
  const progress = useMemo(() => Math.round((index / steps.length) * 100), [index, steps.length]);

  // Восстановление сохранённого состояния при монтировании
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(`cpp-progress-${lessonId}`);
      if (raw) {
        const s: SavedState = JSON.parse(raw);
        setIndex(s.index ?? 0);
        setSelected(s.selected ?? null);
        setChecked(s.checked ?? false);
        setIsCorrect(s.isCorrect ?? false);
        setXp(s.xp ?? 0);
        setUserCode(s.userCode ?? '');
      }
    } catch {}
  }, [lessonId]);

  // Сохранение состояния при каждом изменении
  useEffect(() => {
    try {
      const s: SavedState = { index, selected, checked, isCorrect, xp, userCode };
      sessionStorage.setItem(`cpp-progress-${lessonId}`, JSON.stringify(s));
    } catch {}
  }, [index, selected, checked, isCorrect, xp, userCode, lessonId]);

  const resetStep = () => {
    setSelected(null);
    setChecked(false);
    setIsCorrect(false);
    setUserCode('');
  };

  const checkChoice = () => {
    if (selected === null) return;
    const correct = step.options![selected].correct;
    setChecked(true);
    setIsCorrect(correct);
    if (correct) setXp((v) => v + lesson.xpPerCorrect);
  };

  const checkCode = async () => {
    try {
      const res = await fetch('/api/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: userCode || step.starterCode || '' }),
      });
      const data = await res.json();
      const normalize = (s: string) => s.replace(/\r\n/g, '\n').trim();
      const out = normalize(data.output || '');
      const expected = normalize(step.expectedOutput || '');
      const ok = !data.error && out === expected;
      setChecked(true);
      setIsCorrect(ok);
      if (ok) setXp((v) => v + lesson.xpPerCorrect);
    } catch {
      setChecked(true);
      setIsCorrect(false);
    }
  };

  const next = () => {
    if (index + 1 >= steps.length) {
      setIndex(steps.length);
      return;
    }
    setIndex((i) => i + 1);
    resetStep();
  };

  useEffect(() => {
    if (index >= steps.length) {
      try {
        localStorage.setItem(`cpp-lesson-${lessonId}-done`, 'true');
      } catch {}
    }
  }, [index, steps.length, lessonId]);

  if (index >= steps.length) {
    return (
      <div style={{ padding: 20, color: 'var(--text)' }}>
        <h1>{lesson.finish.title}</h1>
        <p>{lesson.finish.subtitle}</p>
        <h2 style={{ color: 'var(--accent)' }}>+{xp} XP</h2>
        <p>{lesson.finish.nextLesson}</p>
        <Link href="/cpp?tab=practice" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
          ← Вернуться к практике
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: 24, color: 'var(--text)' }}>
      <div style={{ height: 8, background: 'var(--border)', borderRadius: 4, marginBottom: 16 }}>
        <div style={{ width: `${progress}%`, height: '100%', background: 'var(--accent)', borderRadius: 4 }} />
      </div>

      <p style={{ fontSize: 13, color: 'var(--muted)', margin: 0 }}>
        Задание {index + 1} из {steps.length}
      </p>

      <h3 style={{ fontSize: 20 }}>
        {index + 1}. {step.question}
      </h3>

      {step.code && (
        <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8, overflow: 'auto' }}>
          {step.code}
        </pre>
      )}

      {(step.type === 'choice' || step.type === 'fill') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {step.options!.map((opt, i) => {
            const isSel = selected === i;
            let bg = 'var(--accent-soft)';
            let border = 'var(--border)';
            if (isSel && !checked) {
              bg = '#d8b7a6';
              border = 'var(--accent)';
            }
            if (checked && opt.correct) {
              bg = 'var(--green-bg)';
              border = 'var(--green)';
            }
            if (checked && isSel && !opt.correct) {
              bg = 'var(--red-bg)';
              border = 'var(--red)';
            }
            return (
              <button
                key={i}
                disabled={checked}
                onClick={() => setSelected(i)}
                style={{
                  textAlign: 'left',
                  padding: 12,
                  background: bg,
                  color: 'var(--text)',
                  border: `1px solid ${border}`,
                  borderRadius: 8,
                  cursor: checked ? 'default' : 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
      )}

      {step.type === 'code' && (
        <div>
          <CodeEditor
            initialCode={step.starterCode || ''}
            onChange={(v: string) => setUserCode(v)}
          />
          <button
            onClick={checkCode}
            disabled={checked}
            style={{
              marginTop: 10,
              padding: '8px 16px',
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Проверить
          </button>
        </div>
      )}

      {(step.type === 'choice' || step.type === 'fill') && (
        <button
          onClick={checkChoice}
          disabled={selected === null || checked}
          style={{
            marginTop: 12,
            padding: '8px 16px',
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Проверить
        </button>
      )}

      {checked && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 8,
            background: isCorrect ? 'var(--green-bg)' : 'var(--red-bg)',
            color: 'var(--text)',
            border: `1px solid ${isCorrect ? 'var(--green)' : 'var(--red)'}`,
          }}
        >
          <strong>{isCorrect ? 'Верно!' : 'Не совсем.'}</strong>
          {step.explain && <p style={{ margin: '6px 0 0' }}>{step.explain}</p>}
        </div>
      )}

      {checked && (
        <button
          onClick={next}
          style={{
            marginTop: 16,
            padding: '10px 20px',
            background: 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          Дальше
        </button>
      )}

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
        <Link
          href={`/cpp/theory/${lessonId}`}
          style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: 'var(--accent)',
            color: '#fff',
            borderRadius: 8,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          Открыть теорию урока →
        </Link>
      </div>
    </div>
  );
}