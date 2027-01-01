'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cppLessons, cppModules } from '@/data/lessons/cpp';
import TheoryViewer from '@/components/TheoryViewer';
import SectionViewer from '@/components/SectionViewer';
import { cppTermsModules } from '@/data/content/cpp/terms';
import { cppExamplesModules } from '@/data/content/cpp/examples';
import { cppNotesModules } from '@/data/content/cpp/notes';

export default function LanguagePage() {
  const params = useParams();
  const lang = params.lang as string;
  const lessons = lang === 'cpp' ? cppLessons : [];
  const modules = lang === 'cpp' ? cppModules : [];

  const [tab, setTab] = useState<'theory' | 'practice' | 'terms' | 'examples' | 'notes'>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const t = urlParams.get('tab');
      if (t === 'practice' || t === 'terms' || t === 'examples' || t === 'notes' || t === 'theory') return t;
    }
    return 'practice';
  });

  const [done, setDone] = useState<Record<number, boolean>>({});
  const [openModules, setOpenModules] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    for (const mod of cppModules) {
      initial[mod.id] = mod.id === 1;
    }
    return initial;
  });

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

  const toggleModule = (modId: number) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const tabs: { id: 'theory' | 'practice' | 'terms' | 'examples' | 'notes'; label: string; primary?: boolean }[] = [
    { id: 'practice', label: 'Практика', primary: true },
    { id: 'theory', label: 'Теория' },
    { id: 'terms', label: 'Термины' },
    { id: 'examples', label: 'Разборы' },
    { id: 'notes', label: 'Быстрые конспекты' },
  ];

  return (
    <div style={{ padding: 20, color: 'var(--text)', maxWidth: 800, margin: '0 auto' }}>
      <h1>{lang === 'cpp' ? 'C++' : lang === 'python' ? 'Python' : lang} — Учебник</h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: t.primary ? '10px 20px' : '8px 16px',
              background: tab === t.id ? 'var(--accent)' : t.primary ? 'var(--accent-soft)' : 'var(--muted)',
              color: tab === t.id ? '#fff' : t.primary ? 'var(--text)' : '#fff',
              fontWeight: t.primary ? 600 : 400,
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'theory' && <TheoryViewer />}

      {tab === 'terms' && (
        <SectionViewer
          title="Термины C++"
          modules={cppTermsModules}
          renderItem={(t) => (
            <div style={{ padding: 16, background: '#fff', border: '1px solid var(--border)', borderRadius: 12 }}>
              <strong style={{ color: 'var(--accent)', fontSize: 17 }}>{t.name}</strong>
              <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>{t.subtitle}</div>
              <p style={{ margin: '8px 0 0' }}>{t.text}</p>
              {t.example && (
                <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 10, borderRadius: 8, marginTop: 8 }}>
                  {t.example}
                </pre>
              )}
            </div>
          )}
        />
      )}

      {tab === 'examples' && (
        <SectionViewer
          title="Разборы C++"
          modules={cppExamplesModules}
          renderItem={(ex) => (
            <div>
              <h3>{ex.title}</h3>
              <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8, overflow: 'auto' }}>
                {ex.code}
              </pre>
              {ex.table && (
                <table style={{ borderCollapse: 'collapse', width: '100%', margin: '12px 0' }}>
                  <tbody>
                    {ex.table.map((row: string[], r: number) => (
                      <tr key={r}>
                        {row.map((cell: string, c: number) => (
                          <td
                            key={c}
                            style={{
                              border: '1px solid var(--border)',
                              padding: 8,
                              background: r === 0 ? 'var(--accent-soft)' : '#fff',
                              fontWeight: r === 0 ? 600 : 400,
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {ex.bullets && (
                <ul>
                  {ex.bullets.map((b: string, j: number) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
              {ex.output && (
                <>
                  <p style={{ color: 'var(--muted)' }}>Что получится на экране:</p>
                  <pre style={{ background: '#1e1e1e', color: '#d4d4d4', padding: 12, borderRadius: 8 }}>
                    {ex.output}
                  </pre>
                </>
              )}
              {ex.after && <p>{ex.after}</p>}
            </div>
          )}
        />
      )}

      {tab === 'notes' && (
        <SectionViewer
          title="Быстрые конспекты"
          modules={cppNotesModules}
          renderItem={(n) => (
            <div>
              <h3>{n.title}</h3>
              {n.text && <p>{n.text}</p>}
              {n.code && (
                <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8 }}>
                  {n.code}
                </pre>
              )}
              {n.list && (
                <ul>
                  {n.list.map((li: string, i: number) => (
                    <li key={i}>{li}</li>
                  ))}
                </ul>
              )}
              {n.table && (
                <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                  <tbody>
                    {n.table.map((row: string[], i: number) => (
                      <tr key={i}>
                        {row.map((cell: string, j: number) => (
                          <td
                            key={j}
                            style={{
                              border: '1px solid var(--border)',
                              padding: 8,
                              background: i === 0 ? 'var(--accent-soft)' : '#fff',
                              fontWeight: i === 0 ? 600 : 400,
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        />
      )}

      {tab === 'practice' && (
        <>
          {modules.map((mod) => {
            const list = mod.id === 1 ? lessons : lessons.filter((l) => l.id >= mod.id * 100 && l.id < (mod.id + 1) * 100);
            const isOpen = !!openModules[mod.id];

            return (
              <div key={mod.id} style={{ marginTop: 24, border: '1px solid var(--border)', borderRadius: 12, background: '#fff', overflow: 'hidden' }}>
                <button
                  onClick={() => toggleModule(mod.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: 20,
                    background: '#fff',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    color: 'var(--text)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <h2 style={{ margin: 0, fontSize: 20 }}>{mod.title}</h2>
                    <p style={{ color: 'var(--muted)', margin: '6px 0 0' }}>{mod.description}</p>
                  </div>
                  <span style={{ fontSize: 20, color: 'var(--muted)' }}>{isOpen ? '▾' : '▸'}</span>
                </button>

                {isOpen && (
                  <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {list.map((lesson) => {
                      const available = lesson.id <= 8;
                      const isDone = !!done[lesson.id];

                      return (
                        <div
                          key={lesson.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 16,
                            padding: 16,
                            background: isDone ? '#f1efee' : '#fff',
                            border: '1px solid var(--border)',
                            borderRadius: 10,
                            opacity: isDone ? 0.75 : 1,
                            transition: 'opacity 0.15s',
                          }}
                        >
                          <div>
                            <h3 style={{ margin: 0, fontSize: 17, color: isDone ? 'var(--muted)' : 'var(--accent)' }}>
                              Урок {lesson.id}. {lesson.title}
                              {isDone && ' ✓'}
                            </h3>
                            <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 14 }}>
                              {lesson.description}
                            </p>
                            <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--muted)' }}>
                              +{lesson.xp} XP
                            </p>
                          </div>

                          {available ? (
                            <Link
                              href={`/${lang}/lesson/${lesson.id}`}
                              style={{
                                padding: '8px 16px',
                                background: isDone ? 'var(--muted)' : 'var(--accent)',
                                color: '#fff',
                                borderRadius: 8,
                                textDecoration: 'none',
                                whiteSpace: 'nowrap',
                                fontSize: 14,
                              }}
                            >
                              {isDone ? 'Пройти снова' : 'Начать'}
                            </Link>
                          ) : (
                            <button
                              disabled
                              style={{
                                padding: '8px 16px',
                                background: 'var(--border)',
                                color: 'var(--muted)',
                                borderRadius: 8,
                                border: 'none',
                                whiteSpace: 'nowrap',
                                cursor: 'not-allowed',
                                fontSize: 14,
                              }}
                            >
                              Скоро
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}