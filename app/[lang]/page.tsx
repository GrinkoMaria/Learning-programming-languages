'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cppLessons, cppModules } from '@/data/lessons/cpp';

export default function LanguagePage() {
  const params = useParams();
  const lang = params.lang as string;
  const lessons = lang === 'cpp' ? cppLessons : [];
  const modules = lang === 'cpp' ? cppModules : [];

  const [done, setDone] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const map: Record<number, boolean> = {};
    for (const l of lessons) {
      try {
        if (localStorage.getItem(`cpp-lesson-${l.id}-done`) === 'true') {
          map[l.id] = true;
        }
      } catch {}
    }
    setDone(map);
  }, [lessons]);

  return (
    <div style={{ padding: 20, color: 'var(--text)', maxWidth: 800, margin: '0 auto' }}>
      <h1>{lang === 'cpp' ? 'C++' : lang === 'python' ? 'Python' : lang} — Уроки</h1>

      {modules.length === 0 && <p>Для этого языка уроки пока не добавлены.</p>}

      {modules.map((mod) => {
        const modLessons = lessons.filter((l) => l.id >= mod.id * 100 && l.id < (mod.id + 1) * 100);
        // Пока уроки не привязаны по диапазону id, показываем все в первом модуле
        const list = mod.id === 1 ? lessons : modLessons;

        return (
          <div key={mod.id} style={{ marginTop: 30 }}>
            <h2 style={{ marginBottom: 4 }}>{mod.title}</h2>
            <p style={{ color: 'var(--muted)', marginTop: 0 }}>{mod.description}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {list.map((lesson) => {
                const available = lesson.id <= 3;
                const isDone = !!done[lesson.id];

                return (
                  <div
                    key={lesson.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      padding: 20,
                      background: isDone ? '#f1efee' : '#fff',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      opacity: isDone ? 0.75 : 1,
                      transition: 'opacity 0.15s',
                    }}
                  >
                    <div>
                      <h3 style={{ margin: 0, color: isDone ? 'var(--muted)' : 'var(--accent)' }}>
                        Урок {lesson.id}. {lesson.title}
                        {isDone && ' ✓'}
                      </h3>
                      <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>{lesson.description}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)' }}>
                        +{lesson.xp} XP
                      </p>
                    </div>

                    {available ? (
                      <Link
                        href={`/${lang}/lesson/${lesson.id}`}
                        style={{
                          padding: '10px 20px',
                          background: isDone ? 'var(--muted)' : 'var(--accent)',
                          color: '#fff',
                          borderRadius: 8,
                          textDecoration: 'none',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {isDone ? 'Пройти снова' : 'Начать'}
                      </Link>
                    ) : (
                      <button
                        disabled
                        style={{
                          padding: '10px 20px',
                          background: 'var(--border)',
                          color: 'var(--muted)',
                          borderRadius: 8,
                          border: 'none',
                          whiteSpace: 'nowrap',
                          cursor: 'not-allowed',
                        }}
                      >
                        Скоро
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}