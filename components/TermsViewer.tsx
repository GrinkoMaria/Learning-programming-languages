'use client';

const terms = [
  {
    name: 'C++',
    subtitle: 'Язык программирования',
    text: 'Язык, с помощью которого программист создаёт программы и даёт компьютеру инструкции.',
  },
  {
    name: 'Программа',
    subtitle: 'Набор инструкций',
    text: 'Набор инструкций, которые компьютер выполняет для решения определённой задачи.',
  },
  {
    name: 'Исходный код',
    subtitle: 'Текст программы',
    text: 'Текст программы, написанный программистом на языке программирования.',
  },
  {
    name: 'Компилятор',
    subtitle: 'Переводчик кода',
    text: 'Программа, которая переводит исходный код на язык, понятный компьютеру.',
  },
  {
    name: 'Вывод данных',
    subtitle: 'Информация на экране',
    text: 'Отображение информации, которую программа передаёт пользователю.',
  },
  {
    name: 'std::cout',
    subtitle: 'Поток вывода',
    text: 'Объект стандартного потока вывода, который используется для отображения информации на экране.',
  },
  {
    name: 'Строка',
    subtitle: 'Текст в кавычках',
    text: 'Последовательность символов. В C++ текстовую строку записывают в двойных кавычках.',
    example: '"Привет, мир!"',
  },
];

export default function TermsViewer() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Термины · Урок 1</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
        {terms.map((t, i) => (
          <div
            key={i}
            style={{
              padding: 16,
              background: '#fff',
              border: '1px solid var(--border)',
              borderRadius: 12,
            }}
          >
            <strong style={{ color: 'var(--accent)', fontSize: 17 }}>{t.name}</strong>
            <div style={{ color: 'var(--muted)', fontSize: 13, marginTop: 2 }}>{t.subtitle}</div>
            <p style={{ margin: '8px 0 0' }}>{t.text}</p>
            {t.example && (
              <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 10, borderRadius: 8, marginTop: 8 }}>
                {t.example}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}