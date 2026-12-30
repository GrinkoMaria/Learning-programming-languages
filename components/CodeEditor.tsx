'use client';

import { useState } from 'react';
import Editor from '@monaco-editor/react';

export default function CodeEditor({
  initialCode = '',
  onChange,
}: {
  initialCode?: string;
  onChange?: (v: string) => void;
}) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);

  const runCode = async () => {
    setRunning(true);
    setOutput('Компиляция...');
    try {
      const res = await fetch('https://runlet.codealong.live/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: 'cpp',
          code: code,
        }),
      });
      const data = await res.json();
      if (data.status === 'OK') {
        setOutput(data.stdout || 'Программа выполнилась без вывода.');
      } else if (data.status === 'CE') {
        setOutput('Ошибка компиляции:\n' + data.stderr);
      } else {
        setOutput(`Ошибка (${data.status}):\n${data.stderr || data.stdout}`);
      }
    } catch (e: any) {
      setOutput('Ошибка сети: ' + e.message);
    }
    setRunning(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '600px', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ padding: 10, borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <button
          onClick={runCode}
          disabled={running}
          style={{
            padding: '8px 16px',
            background: running ? 'var(--muted)' : 'var(--accent)',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            cursor: running ? 'not-allowed' : 'pointer',
            fontFamily: 'inherit',
          }}
        >
          {running ? 'Выполняется...' : '▶ Запустить'}
        </button>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <Editor
          height="100%"
          defaultLanguage="cpp"
          theme="vs-dark"
          value={code}
          onChange={(v) => {
            const val = v || '';
            setCode(val);
            onChange?.(val);
          }}
          options={{ fontSize: 14, minimap: { enabled: false }, automaticLayout: true }}
        />
      </div>

      <div
        style={{
          height: '30%',
          borderTop: '1px solid var(--border)',
          background: '#2b2a2c',
          color: '#f5f3f2',
          padding: 10,
          overflow: 'auto',
          fontFamily: 'var(--font-jetbrains), monospace',
          fontSize: 13,
          whiteSpace: 'pre-wrap',
        }}
      >
        {output || 'Нажми «Запустить», чтобы увидеть результат.'}
      </div>
    </div>
  );
}