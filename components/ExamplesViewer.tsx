'use client';

const examples = [
  {
    title: 'Разбор 1. Первая команда вывода',
    code: 'std::cout << "Привет, мир!";',
    table: [
      ['Элемент', 'Значение'],
      ['std::cout', 'Объект вывода информации'],
      ['<<', 'Передаёт данные в поток вывода'],
      ['"Привет, мир!"', 'Текст, который нужно вывести'],
      [';', 'Завершает инструкцию'],
    ],
    output: 'Привет, мир!',
  },
  {
    title: 'Разбор 2. Вывод нескольких элементов',
    code: 'std::cout << "Привет, ";\nstd::cout << "C++!";',
    bullets: [
      'Первая инструкция выводит Привет, .',
      'Вторая инструкция выводит C++!.',
      'Обе инструкции выполняются последовательно.',
    ],
    output: 'Привет, C++!',
  },
  {
    title: 'Разбор 3. Вывод текста и числа',
    code: 'std::cout << "Мне ";\nstd::cout << 15;\nstd::cout << " лет.";',
    bullets: ['Текст записан в кавычках, а число 15 — без кавычек.'],
    output: 'Мне 15 лет.',
  },
  {
    title: 'Разбор 4. Почему кавычки важны?',
    code: 'std::cout << "2 + 2";\nstd::cout << 2 + 2;',
    bullets: [
      'Первая команда выводит текст 2 + 2.',
      'Вторая команда выводит результат вычисления 4.',
    ],
    output: '2 + 24',
  },
];

export default function ExamplesViewer() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Разборы · Урок 1</h2>

      {examples.map((ex, i) => (
        <section key={i} style={{ marginTop: 24 }}>
          <h3>{ex.title}</h3>

          <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8, overflow: 'auto' }}>
            {ex.code}
          </pre>

          {ex.table && (
            <table style={{ borderCollapse: 'collapse', width: '100%', margin: '12px 0' }}>
              <tbody>
                {ex.table.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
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
              {ex.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          )}

          <p style={{ color: 'var(--muted)' }}>Что получится на экране:</p>
          <pre style={{ background: '#1e1e1e', color: '#d4d4d4', padding: 12, borderRadius: 8 }}>
            {ex.output}
          </pre>
        </section>
      ))}
    </div>
  );
}