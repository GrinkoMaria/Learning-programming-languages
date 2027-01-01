'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cppTheoryModules } from '@/data/theory/cpp';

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

export default function TheoryLessonPage() {
  const params = useParams();
  const lang = params.lang as string;
  const id = Number(params.id);

  const allLessons: TheoryLesson[] = cppTheoryModules.flatMap(
    (m) => m.lessons as unknown as TheoryLesson[]
  );
  const lesson = allLessons.find((l) => l.id === id);

  if (!lesson) {
    return (
      <div style={{ padding: 20 }}>
        <p>Теория для этого урока пока не добавлена.</p>
        <Link href={`/${lang}/lesson/${id}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
          ← Назад к уроку
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 800, margin: '0 auto', color: 'var(--text)' }}>
      <Link href={`/${lang}/lesson/${id}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
        ← Назад к уроку
      </Link>

      <h1>{lesson.title}</h1>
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
                <span key={i} style={{ padding: '6px 12px', background: 'var(--accent-soft)', borderRadius: 8 }}>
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
    </div>
  );
}