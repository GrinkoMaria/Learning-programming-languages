'use client';

import { useState } from 'react';

type Module = {
  moduleId: number;
  moduleTitle: string;
  lessons: { lessonId: number; lessonTitle: string; items: any[] }[];
};

type Props = {
  modules: Module[];
  renderItem: (item: any, idx: number) => React.ReactNode;
  title: string;
};

export default function SectionViewer({ modules, renderItem, title }: Props) {
  const [moduleId, setModuleId] = useState<number | null>(null);
  const [lessonId, setLessonId] = useState<number | null>(null);

  if (moduleId === null) {
    return (
      <div style={{ padding: 20 }}>
        <h2>{title}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
          {modules.map((mod) => (
            <button
              key={mod.moduleId}
              onClick={() => setModuleId(mod.moduleId)}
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
              <h3 style={{ margin: 0, color: 'var(--accent)' }}>{mod.moduleTitle}</h3>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const mod = modules.find((m) => m.moduleId === moduleId)!;

  if (lessonId === null) {
    return (
      <div style={{ padding: 20 }}>
        <button onClick={() => setModuleId(null)} style={{ marginBottom: 16 }}>
          ← Назад к модулям
        </button>
        <h2>{mod.moduleTitle}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
          {mod.lessons.map((les) => (
            <button
              key={les.lessonId}
              onClick={() => setLessonId(les.lessonId)}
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
              <strong style={{ color: 'var(--accent)' }}>{les.lessonTitle}</strong>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const lesson = mod.lessons.find((l) => l.lessonId === lessonId)!;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setLessonId(null)} style={{ marginBottom: 16 }}>
        ← Назад к урокам
      </button>
      <h2>{lesson.lessonTitle}</h2>

      {lesson.items.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>Материал по этому уроку скоро появится.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16 }}>
          {lesson.items.map((item, idx) => (
            <div key={idx}>{renderItem(item, idx)}</div>
          ))}
        </div>
      )}
    </div>
  );
}