'use client';

import { useState } from 'react';
import { cppTheoryModules, cppTerms, cppTermsShort } from '@/data/theory/cpp';

type Section = {
  heading: string;
  paragraphs?: string[];
  flow?: string[];
  code?: string;
  output?: string;
  bullets?: string[];
  table?: string[][];
  after?: string;
};

type TheoryLesson = {
  id: number;
  title: string;
  subtitle: string;
  sections: Section[];
};

type TheoryModule = {
  id: number;
  title: string;
  description: string;
  lessons: TheoryLesson[];
};

export default function TheoryViewer() {
  const [moduleId, setModuleId] = useState<number | null>(null);
  const [lessonIdx, setLessonIdx] = useState<number | null>(null);

  const modules = cppTheoryModules as TheoryModule[];

  if (moduleId === null) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Теория C++</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
          {modules.map((mod) => (
            <button
              key={mod.id}
              onClick={() => setModuleId(mod.id)}
              style={{
                textAlign: 'left',
                padding: 20,
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 12,
                cursor: 'pointer',
                fontFamily: 'inherit',
                color: 'var(--text)',
              }}
            >
              <h3 style={{ margin: 0, color: 'var(--accent)' }}>{mod.title}</h3>
              <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>{mod.description}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const mod = modules.find((m) => m.id === moduleId)!;

  if (lessonIdx === null) {
    return (
      <div style={{ padding: 20 }}>
        <button onClick={() => setModuleId(null)} style={{ marginBottom: 16 }}>
          ← Назад к модулям
        </button>
        <h2>{mod.title}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
          {mod.lessons.map((les, i) => (
            <button
              key={les.id}
              onClick={() => setLessonIdx(i)}
              style={{
                textAlign: 'left',
                padding: 16,
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 12,
                cursor: 'pointer',
                fontFamily: 'inherit',
                color: 'var(--text)',
              }}
            >
              <strong style={{ color: 'var(--accent)' }}>{les.title}</strong>
              <div style={{ color: 'var(--muted)', fontSize: 14 }}>{les.subtitle}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const lesson = mod.lessons[lessonIdx];
  const terms = lesson.id >= 9 ? cppTermsShort : cppTerms;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setLessonIdx(null)} style={{ marginBottom: 16 }}>
        ← Назад к урокам
      </button>

      <h2>{lesson.title}</h2>
      <p style={{ color: 'var(--muted)' }}>{lesson.subtitle}</p>

      {lesson.sections.map((s, idx) => (
        <section key={idx} style={{ marginTop: 24 }}>
          <h3>{s.heading}</h3>

          {s.paragraphs?.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {s.flow && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
              {s.flow.map((f, i) => (
                <span
                  key={i}
                  style={{
                    padding: '6px 12px',
                    background: 'var(--accent-soft)',
                    borderRadius: 8,
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          )}

          {s.code && (
            <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8, overflow: 'auto' }}>
              {s.code}
            </pre>
          )}

          {s.output && (
            <pre style={{ background: '#1e1e1e', color: '#d4d4d4', padding: 12, borderRadius: 8 }}>
              {s.output}
            </pre>
          )}

          {s.bullets && (
            <ul>
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}

          {s.table && (
            <table style={{ borderCollapse: 'collapse', width: '100%', margin: '12px 0' }}>
              <tbody>
                {s.table.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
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

          {s.after && <p>{s.after}</p>}
        </section>
      ))}

      <section style={{ marginTop: 40 }}>
        <h3>Словарь основных терминов</h3>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <tbody>
            {terms.map(([term, def], i) => (
              <tr key={i}>
                <td style={{ border: '1px solid var(--border)', padding: 8, fontWeight: 600, width: 220 }}>{term}</td>
                <td style={{ border: '1px solid var(--border)', padding: 8 }}>{def}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}