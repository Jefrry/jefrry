import type { Language } from '~/types/language/language';

interface Translation {
  title: string;
  description: string;
  navigation: string;
  about: string;
  experience: string;
  projects: string;
  articles: string;
  contacts: string;
  language: string;
  skip: string;
  backToTop: string;
  privacyPolicy: string;
  cookieSettings: string;
  cookieBanner: {
    description: string;
    decline: string;
    accept: string;
  };
  authorContacts: string;
  technologies: string;
  mainTechnologies: string;
  results: string;
  active: string;
  rare: string;
  used: string;
  skills: string;
  whale: string;
}

export const TRANSLATIONS: Record<Language, Translation> = {
  ru: {
    title: 'Егор Ильин — Fullstack разработчик',
    description: 'Егор Ильин — Fullstack разработчик. Создаю веб-приложения на React, Vue, Go и Node.js. Опыт, навыки и контакты.',
    navigation: 'Основная навигация',
    about: 'Обо мне',
    experience: 'Опыт работы',
    projects: 'Проекты',
    articles: 'Статьи',
    contacts: 'Контакты',
    language: 'Язык',
    skip: 'К содержимому',
    backToTop: 'Вернуться наверх ↑',
    privacyPolicy: 'Политика конфиденциальности',
    cookieSettings: 'Настройки cookie',
    cookieBanner: {
      description: 'Я использую Яндекс Метрику и файлы cookie для анализа посещаемости и улучшения сайта. Вы можете принять или отклонить сбор аналитических данных.',
      decline: 'Отклонить',
      accept: 'Принять',
    },
    authorContacts: 'Контакты автора',
    technologies: 'Технологии',
    mainTechnologies: 'Основные технологии',
    results: 'Результаты и полный стек',
    active: 'Активно работал: ',
    rare: 'Работал реже: ',
    used: 'Также было на проекте: ',
    skills: 'Технологии и подход',
    whale: 'Синий кит',
  },
  en: {
    title: 'Egor Ilin — Fullstack developer',
    description: 'Egor Ilin — Fullstack developer. I build web applications with React, Vue, Go and Node.js. Experience, skills and contacts.',
    navigation: 'Main navigation',
    about: 'About me',
    experience: 'Work experience',
    projects: 'Projects',
    articles: 'Articles',
    contacts: 'Contacts',
    language: 'Language',
    skip: 'Skip to content',
    backToTop: 'Back to top ↑',
    privacyPolicy: 'Privacy Policy',
    cookieSettings: 'Cookie Settings',
    cookieBanner: {
      description: 'I use Yandex Metrica and cookies to understand how visitors use this website and improve it. You can accept or decline analytics.',
      decline: 'Decline',
      accept: 'Accept',
    },
    authorContacts: 'Author contacts',
    technologies: 'Technologies',
    mainTechnologies: 'Main technologies',
    results: 'Achievements and full stack',
    active: 'Used regularly: ',
    rare: 'Used occasionally: ',
    used: 'Also used on the project: ',
    skills: 'Technologies and approach',
    whale: 'Blue whale',
  },
};
