import type { ModuleContent } from './terms';

export type NoteItem = {
  title: string;
  text?: string;
  code?: string;
  list?: string[];
  table?: string[][];
};

export const cppNotesModules: ModuleContent<NoteItem>[] = [
  {
    moduleId: 1,
    moduleTitle: 'Модуль 1. Основы C++',
    lessons: [
      {
        lessonId: 1,
        lessonTitle: 'Урок 1. Первое знакомство с C++',
        items: [
          { title: 'Что такое C++?', text: 'Язык программирования для создания программ.' },
          { title: 'Что такое компилятор?', text: 'Программа, которая переводит исходный код в машинный код.' },
          { title: 'Как вывести текст?', code: 'std::cout << "Привет!";' },
          { title: 'Как вывести число?', code: 'std::cout << 10;' },
          { title: 'Как вывести несколько элементов?', code: 'std::cout << "Привет, " << "мир!";' },
          {
            title: 'Запомни',
            list: [
              'std::cout — вывод информации.',
              '<< — передача данных в поток вывода.',
              '" " — двойные кавычки для текстовой строки.',
              '; — завершение инструкции.',
            ],
          },
          {
            title: 'Мини-шпаргалка',
            table: [
              ['Нужно сделать', 'Запись'],
              ['Вывести текст', 'std::cout << "Текст";'],
              ['Вывести число', 'std::cout << 10;'],
              ['Вывести несколько частей', 'std::cout << "А" << "Б";'],
            ],
          },
        ],
      },
      {
        lessonId: 2,
        lessonTitle: 'Урок 2. Подключение библиотек и iostream',
        items: [
          { title: '1. Подключение заголовочного файла', code: '#include <iostream>' },
          { title: '2. Пространство имён', code: 'std' },
          { title: '3. Вывод информации', code: 'std::cout << "Привет!";' },
          { title: '4. Ввод информации', code: 'std::cin >> number;' },
          { title: '5. Обращение к элементу пространства имён', code: 'std::cout', text: 'Здесь :: отделяет название пространства имён от имени элемента.' },
          {
            title: 'Главное запомнить',
            list: [
              '#include — подключение заголовочного файла.',
              '<iostream> — средства ввода и вывода.',
              'std — стандартное пространство имён.',
              'cout — вывод.',
              'cin — ввод.',
              ':: — оператор разрешения области видимости.',
            ],
          },
          {
            title: 'Мини-шпаргалка',
            table: [
              ['Нужно сделать', 'Запись'],
              ['Подключить ввод и вывод', '#include <iostream>'],
              ['Вывести текст', 'std::cout << "Текст";'],
              ['Получить данные', 'std::cin >> number;'],
              ['Обратиться к cout', 'std::cout'],
              ['Обратиться к cin', 'std::cin'],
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