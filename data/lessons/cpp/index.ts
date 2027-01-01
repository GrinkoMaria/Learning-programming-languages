export type LessonMeta = {
  id: number;
  slug: string;
  title: string;
  description: string;
  xp: number;
  available: boolean;
};

export type ModuleMeta = {
  id: number;
  title: string;
  description: string;
};

export const cppModules: ModuleMeta[] = [
  {
    id: 1,
    title: 'Модуль 1. Основы C++',
    description: 'Первая программа, подключение библиотек и структура программы.',
  },
  {
    id: 2,
    title: 'Модуль 2. Переменные',
    description: 'Числовые переменные, типы данных и работа с ними.',
  },
];

export const cppLessons: LessonMeta[] = [
  { id: 1, slug: '01-intro', title: 'Первое знакомство с C++', description: 'Что такое C++, компилятор и первая команда вывода.', xp: 50, available: true },
  { id: 2, slug: '02-iostream', title: 'Подключение библиотек и iostream', description: 'Зачем нужен #include, что такое библиотека и iostream.', xp: 50, available: true },
  { id: 3, slug: '03-main', title: 'Структура программы и main()', description: 'Точка входа, фигурные скобки и return 0.', xp: 50, available: true },
  { id: 4, slug: '04-semicolon', title: 'Точка с запятой и фигурные скобки', description: 'Правила, без которых код не скомпилируется.', xp: 50, available: true },
  { id: 5, slug: '05-newline', title: 'Перенос строки — \\n', description: 'Управляем выводом текста в консоль.', xp: 50, available: true },
  { id: 6, slug: '06-comments', title: 'Комментарии в C++', description: 'Как оставлять пояснения в коде.', xp: 50, available: true },
  { id: 7, slug: '07-review', title: 'Повторение: первые шаги в C++', description: 'Закрепляем первые три урока.', xp: 50, available: true },
  { id: 8, slug: '08-final-review', title: 'Итоговое повторение: собираем свою программу', description: 'Собираем всё вместе и завершаем модуль.', xp: 50, available: true },
  { id: 9, slug: '09-numeric-variables', title: 'Числовые переменные', description: 'Как создавать переменные, задавать значения и выводить их.', xp: 50, available: true },
];