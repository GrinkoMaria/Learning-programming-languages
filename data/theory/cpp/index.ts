import { theoryLesson1 } from './01-intro';
import { theoryLesson2 } from './02-iostream';
import { theoryLesson3 } from './03-main';
import { theoryLesson4 } from './04-semicolon';
import { theoryLesson5 } from './05-newline';
import { theoryLesson6 } from './06-comments';
import { theoryLesson7 } from './07-review';
import { theoryLesson8 } from './08-final-review';
import { theoryLesson9 } from './09-numeric-variables';
import { theoryLesson10 } from './10-float';

export { cppTerms, cppTermsShort } from './terms';

export const cppTheoryModules = [
  {
    id: 1,
    title: 'Раздел 1 · Основы C++',
    description: 'Язык программирования, компилятор, библиотеки и структура программы.',
    lessons: [theoryLesson1, theoryLesson2, theoryLesson3, theoryLesson4, theoryLesson5, theoryLesson6, theoryLesson7, theoryLesson8],
  },
  {
    id: 2,
    title: 'Раздел 2 · Переменные',
    description: 'Числовые переменные, типы данных и работа с ними.',
    lessons: [theoryLesson9, theoryLesson10],
  },
];