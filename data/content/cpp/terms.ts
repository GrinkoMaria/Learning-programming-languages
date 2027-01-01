export type TermItem = {
  name: string;
  subtitle: string;
  text: string;
  example?: string;
};

export type LessonContent<T> = {
  lessonId: number;
  lessonTitle: string;
  items: T[];
};

export type ModuleContent<T> = {
  moduleId: number;
  moduleTitle: string;
  lessons: LessonContent<T>[];
};

export const cppTermsModules: ModuleContent<TermItem>[] = [
  {
    moduleId: 1,
    moduleTitle: 'Модуль 1. Основы C++',
    lessons: [
      {
        lessonId: 1,
        lessonTitle: 'Урок 1. Первое знакомство с C++',
        items: [
          { name: 'C++', subtitle: 'Язык программирования', text: 'Язык, с помощью которого программист создаёт программы и даёт компьютеру инструкции.' },
          { name: 'Программа', subtitle: 'Набор инструкций', text: 'Набор инструкций, которые компьютер выполняет для решения определённой задачи.' },
          { name: 'Исходный код', subtitle: 'Текст программы', text: 'Текст программы, написанный программистом на языке программирования.' },
          { name: 'Компилятор', subtitle: 'Переводчик кода', text: 'Программа, которая переводит исходный код на язык, понятный компьютеру.' },
          { name: 'Вывод данных', subtitle: 'Информация на экране', text: 'Отображение информации, которую программа передаёт пользователю.' },
          { name: 'std::cout', subtitle: 'Поток вывода', text: 'Объект стандартного потока вывода, который используется для отображения информации на экране.' },
          { name: 'Строка', subtitle: 'Текст в кавычках', text: 'Последовательность символов. В C++ текстовую строку записывают в двойных кавычках.', example: '"Привет, мир!"' },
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