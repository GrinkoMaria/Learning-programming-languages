'use client';

export default function NotesViewer() {
  return (
    <div style={{ padding: 20 }}>
      <h2>C++ за минуту</h2>

      <h3>Что такое C++?</h3>
      <p>Язык программирования для создания программ.</p>

      <h3>Что такое компилятор?</h3>
      <p>Программа, которая переводит исходный код в машинный код.</p>

      <h3>Как вывести текст?</h3>
      <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8 }}>
        std::cout &lt;&lt; "Привет!";
      </pre>

      <h3>Как вывести число?</h3>
      <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8 }}>
        std::cout &lt;&lt; 10;
      </pre>

      <h3>Как вывести несколько элементов?</h3>
      <pre style={{ background: '#2b2a2c', color: '#f5f3f2', padding: 12, borderRadius: 8 }}>
        std::cout &lt;&lt; "Привет, " &lt;&lt; "мир!";
      </pre>

      <h3>Запомни:</h3>
      <ul>
        <li><code>std::cout</code> — вывод информации.</li>
        <li><code>&lt;&lt;</code> — передача данных в поток вывода.</li>
        <li><code>" "</code> — двойные кавычки для текстовой строки.</li>
        <li><code>;</code> — завершение инструкции.</li>
      </ul>

      <h3>Мини-шпаргалка</h3>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <tbody>
          <tr>
            <td style={{ border: '1px solid var(--border)', padding: 8, fontWeight: 600 }}>Нужно сделать</td>
            <td style={{ border: '1px solid var(--border)', padding: 8, fontWeight: 600 }}>Запись</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}>Вывести текст</td>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}><code>std::cout &lt;&lt; "Текст";</code></td>
          </tr>
          <tr>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}>Вывести число</td>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}><code>std::cout &lt;&lt; 10;</code></td>
          </tr>
          <tr>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}>Вывести несколько частей</td>
            <td style={{ border: '1px solid var(--border)', padding: 8 }}><code>std::cout &lt;&lt; "А" &lt;&lt; "Б";</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}