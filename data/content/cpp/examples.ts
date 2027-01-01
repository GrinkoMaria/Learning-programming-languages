import type { ModuleContent } from './terms';

export type ExampleItem = {
  title: string;
  code: string;
  table?: string[][];
  bullets?: string[];
  output?: string;
  after?: string;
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
      {
        lessonId: 2,
        lessonTitle: 'Урок 2. Подключение библиотек и iostream',
        items: [
          {
            title: 'Разбор 1. Подключение iostream',
            code: '#include <iostream>',
            table: [
              ['Элемент', 'Значение'],
              ['#', 'Начало директивы препроцессора'],
              ['include', 'Подключение файла'],
              ['<iostream>', 'Имя заголовочного файла'],
            ],
            after: 'Без подключения iostream программа не сможет использовать стандартные средства std::cout и std::cin через этот заголовочный файл.',
          },
          {
            title: 'Разбор 2. Использование std::cout',
            code: '#include <iostream>\n\nint main() {\n    std::cout << "Привет!";\n    return 0;\n}',
            bullets: [
              'std — стандартное пространство имён.',
              ':: — обращение к элементу внутри пространства имён.',
              'cout — объект вывода.',
            ],
            output: 'Привет!',
          },
          {
            title: 'Разбор 3. Использование std::cin',
            code: '#include <iostream>\n\nint main() {\n    int number;\n\n    std::cin >> number;\n\n    std::cout << number;\n\n    return 0;\n}',
            bullets: [
              'Программа ожидает, пока пользователь введёт значение.',
              'std::cin получает введённые данные.',
              'Оператор >> передаёт их переменной number.',
              'std::cout выводит полученное значение.',
            ],
            output: '25',
            after: 'Если пользователь введёт 25, программа выведет 25. (Переменная здесь только для демонстрации ввода.)',
          },
          {
            title: 'Разбор 4. Почему пишут std::cout?',
            code: '// Вариант 1\n#include <iostream>\n\nint main() {\n    std::cout << "Привет!";\n    return 0;\n}\n\n// Вариант 2\n#include <iostream>\n\nusing namespace std;\n\nint main() {\n    cout << "Привет!";\n    return 0;\n}',
            bullets: [
              'В первом варианте явно указываем пространство имён через std::.',
              'Во втором варианте using namespace std; позволяет обращаться к элементам без std::.',
              'Для начала обучения рекомендуется первый вариант.',
            ],
          },
        ],
      },
      { lessonId: 3, lessonTitle: 'Урок 3. Структура программы и main()', items: [] },
      { lessonId: 4, lessonTitle: 'Урок 4. Точка с запятой и фигурные скобки', items: [] },
      { lessonId: 5, lessonTitle: 'Урок 5. Перенос строки — \\n', items: [] },
      { lessonId: 6, lessonTitle: 'Урок 6. Комментарии в C++', items: [] },
      { lessonId: 7, lessonTitle: 'Урок 7. Повторение', items: [] },
      { lessonId: 8, lessonTitle: 'Урок 8. Итоговое повторение', items: [] },
    ],
  },
];