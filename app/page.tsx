'use client';

import Link from 'next/link';

const languages = [
  { id: 'cpp', name: 'C++', desc: 'Системное программирование, алгоритмы, игры' },
  { id: 'python', name: 'Python', desc: 'Скрипты, анализ данных, ИИ' },
  { id: 'js', name: 'JavaScript', desc: 'Веб, фронтенд, Node.js' },
];

export default function Home() {
  return (
    <div style={{ padding: 20, color: 'var(--text)' }}>
      <h1>Выбери язык</h1>
      <div style={{ display: 'flex', gap: 20, marginTop: 20, flexWrap: 'wrap' }}>
        {languages.map((lang) => (
          <Link
            key={lang.id}
            href={`/${lang.id}`}
            style={{
              display: 'block',
              width: 260,
              padding: 20,
              border: '1px solid var(--border)',
              borderRadius: 12,
              textDecoration: 'none',
              color: 'inherit',
              background: '#fff',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
          >
            <h2 style={{ color: 'var(--accent)' }}>{lang.name}</h2>
            <p style={{ color: 'var(--muted)', margin: 0 }}>{lang.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}