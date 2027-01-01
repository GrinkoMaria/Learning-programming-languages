import type { ModuleContent } from './terms';

export type ExampleItem = {
  title: string;
  code: string;
  table?: string[][];
  bullets?: string[];
  output?: string;
};

export const cppExamplesModules: ModuleContent<ExampleItem>[] = [
  {
    moduleId: 1,
    moduleTitle: 'Модуль 1. Основы C++',
    lessons: [
      {
        lessonId: 1,
        lessonTitle: 'Урок 1. Первое знакомство с C++',
        items: [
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
            bullets: ['Первая команда выводит текст 2 + 2.', 'Вторая команда выводит результат вычисления 4.'],
            output: '2 + 24',
          },
        ],
      },
      { lessonId: 2, lessonTitle: 'Урок 2. Подключение библиотек и iostream', items: [] },
      { lessonId: 3, lessonTitle: 'Урок 3. Структура программы и main()', items: [] },
      { lessonId: 4, lessonTitle: 'Урок 4. Точка с запятой и фигурные скобки', items: [] },
      { lessonId: 5, lessonTitle: 'Урок 5. Перенос строки — \\n', items: [] },
      { lessonId: 6, lessonTitle: 'Урок 6. Комментарии в C++', items: [] },
      { lessonId: 7, lessonTitle: 'Урок 7. Повторение', items: [] },
      { lessonId: 8, lessonTitle: 'Урок 8. Итоговое повторение', items: [] },
    ],
  },
];