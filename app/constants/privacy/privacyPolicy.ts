import type { Language } from '~/types/language/language';

interface PrivacyPolicy {
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; paragraphs: string[] }[];
  contactHeading: string;
  contactText: string;
  sourcesHeading: string;
  sources: { label: string; href: string }[];
}

export const PRIVACY_UPDATED_AT = '2026-12-25';
export const PRIVACY_CONTACT = 'contact@jefrry.dev';

export const PRIVACY_POLICY: Record<Language, PrivacyPolicy> = {
  ru: {
    title: 'Политика конфиденциальности',
    description: 'Порядок обработки данных посетителей сайта jefrry.dev и использования Яндекс Метрики и файлов cookie.',
    updated: 'Последнее обновление',
    sections: [
      {
        heading: 'Оператор и область действия',
        paragraphs: [
          'Оператор персональных данных — Егор Ильин, физическое лицо и владелец сайта jefrry.dev. Политика относится к посетителям обеих языковых версий сайта и лицам, обращающимся к автору по вопросам обработки данных.',
          'Ознакомление с политикой и продолжение просмотра сайта не являются согласием на аналитику.',
        ],
      },
      {
        heading: 'Цели и основания обработки',
        paragraphs: [
          'Я использую аналитику, чтобы оценивать посещаемость, источники переходов и интерес к проектам, резюме и контактам, а также улучшать сайт. По интересу посетителей к прототипам я оцениваю, насколько они востребованы, и решаю, какие проекты стоит развивать до MVP (минимально жизнеспособного продукта) и затем до версии, готовой к запуску.',
          'Основанием для аналитики служит явно выраженное добровольное согласие посетителя. Отказ не ограничивает доступ к содержимому.',
          'Технические данные, необходимые для доставки страниц, обеспечения безопасности и диагностики, и сведения из обращений обрабатываются отдельно от аналитики. Сведения об основаниях и объёме этой обработки уточняются.',
        ],
      },
      {
        heading: 'Какие данные обрабатываются',
        paragraphs: [
          'При согласии на аналитику Яндекс Метрика может получать сетевые и технические данные (IP-адрес, сведения о браузере, операционной системе и устройстве, идентификаторы cookie), сведения о посещениях, источнике перехода, просмотренных страницах и действиях на сайте.',
          'Учитываются язык страницы, нажатия на скачивание резюме, внешние ресурсы проектов, контакты автора и переключение языка. В адресах допускаются проверенные UTM-метки источников переходов; произвольные параметры не предназначены для сбора. Вебвизор, карта кликов и автоматическое отслеживание ссылок не используются.',
          'При обращении к оператору могут обрабатываться адрес для ответа, содержание обращения и другие сведения, которые посетитель сам предоставил. Сам факт нажатия на ссылку контакта не подтверждает отправку сообщения. Внешние сайты и приложения действуют по своим правилам конфиденциальности.',
        ],
      },
      {
        heading: 'Операции с данными и роль Яндекса',
        paragraphs: [
          'Для получения и анализа статистики данные могут автоматически собираться, записываться, систематизироваться, храниться, извлекаться, использоваться, передаваться для обработки, обезличиваться, блокироваться и удаляться или уничтожаться.',
          'Данные счётчика передаются Яндексу. Согласно условиям Метрики, Яндекс обрабатывает данные посетителей по поручению оператора и может также обрабатывать их для предусмотренных условиями сервиса целей на условиях собственной политики конфиденциальности. Ссылки на эти документы приведены ниже.',
        ],
      },
      {
        heading: 'Файлы cookie и локальное хранилище',
        paragraphs: [
          'Метрика может использовать cookie и другие идентификаторы браузера для формирования статистики после согласия посетителя. Сайт использует localStorage для сохранения решения об аналитике (согласие или отказ), версии условий, даты выбора и окончания его действия. Эта запись хранится в браузере, общая для RU и EN и не отправляется оператору на сервер.',
          'Срок действия выбора составляет шесть календарных месяцев с момента принятия решения. По истечении срока или при существенном изменении условий сайт повторно предложит сделать выбор. Если сохранение недоступно, решение действует до перезагрузки страницы. Шесть месяцев — это срок выбора в браузере, а не срок хранения аналитической статистики или журналов.',
        ],
      },
      {
        heading: 'Сроки хранения, удаление и размещение данных',
        paragraphs: [
          'Данные должны храниться не дольше, чем это необходимо для соответствующей цели, если иной срок не предусмотрен применимыми требованиями. По достижении цели или утрате основания обработки данные подлежат удалению, уничтожению или иному предусмотренному законом действию с учётом обязательных сроков и доступных средств обработки.',
          'Я уточняю сроки хранения статистики Метрики, обращений и технических журналов VPS и провайдера, состав журналов, порядок удаления, получателей данных, страны их хранения и условия возможной трансграничной передачи.',
        ],
      },
      {
        heading: 'Защита данных',
        paragraphs: [
          'Сайт использует HTTPS, ограничивает объём данных, передаваемых в Метрику, и включает аналитику только с согласия посетителя. Сведения о мерах защиты инфраструктуры и доступе к журналам уточняются.',
        ],
      },
      {
        heading: 'Выбор и отзыв согласия',
        paragraphs: [
          'Аналитика включается только после явного согласия. Решение можно изменить в любое время через «Настройки cookie» в подвале сайта. Отзыв согласия прекращает последующий сбор аналитики. Он сам по себе не удаляет ранее отправленные данные или ранее установленные cookie.',
          'Дополнительно можно использовать блокировщик Яндекс Метрики (ссылка ниже) или управление cookie и данными сайтов в браузере. Очистка локального хранилища приведёт к повторному запросу выбора на сайте.',
        ],
      },
      {
        heading: 'Права посетителей',
        paragraphs: [
          'В пределах применимого законодательства посетитель может запросить сведения о своих данных и их обработке, потребовать уточнения, ограничения обработки, блокирования или удаления данных, отозвать согласие, а также обратиться с жалобой в компетентный надзорный орган или суд.',
          'Для реализации этих прав необходимо направить обращение оператору по указанному ниже адресу. Оператор может запросить минимальные сведения, необходимые для идентификации заявителя и поиска данных, и рассматривает обращение в установленном применимым законодательством порядке.',
        ],
      },
    ],
    contactHeading: 'Обращения по вопросам конфиденциальности',
    contactText: 'Укажите суть обращения и, при необходимости, сведения, по которым можно найти относящиеся к вам данные. Контакт оператора:',
    sourcesHeading: 'Документы и инструменты Яндекса',
    sources: [
      { label: 'Условия использования Яндекс Метрики', href: 'https://yandex.ru/legal/metrica_termsofuse/ru/' },
      { label: 'Политика конфиденциальности Яндекса', href: 'https://yandex.ru/legal/confidential/ru/' },
      { label: 'Блокировщик Яндекс Метрики', href: 'https://yandex.ru/support/metrica/ru/general/opt-out' },
    ],
  },
  en: {
    title: 'Privacy Policy',
    description: 'How visitor data is processed on jefrry.dev and how Yandex Metrica and cookies are used.',
    updated: 'Last updated',
    sections: [
      {
        heading: 'Controller and scope',
        paragraphs: [
          'The personal data controller is Egor Ilin, an individual and the owner of jefrry.dev. This policy applies to visitors of both language versions of the website and people who contact the author about data processing.',
          'Reading this policy and continuing to browse the website do not constitute consent to analytics.',
        ],
      },
      {
        heading: 'Purposes and legal bases for processing',
        paragraphs: [
          'I use analytics to understand website traffic, referral sources, and interest in my projects, resume, and contact links, and to improve the site. I use visitor interest in prototypes to gauge demand and decide which projects to develop into minimum viable products (MVPs) and eventually into production-ready versions.',
          'Analytics is based on the visitor’s explicit, voluntary consent. Declining does not restrict access to the content.',
          'Technical data needed to deliver pages, keep the site secure and diagnose issues, as well as information received in inquiries, is processed separately from analytics. I am verifying the legal bases and scope of this processing.',
        ],
      },
      {
        heading: 'What data is processed',
        paragraphs: [
          'With analytics consent, Yandex Metrica may receive network and technical data (IP address, browser, operating system and device information, cookie identifiers), information about visits, referral sources, pages viewed and actions on the website.',
          'Analytics covers page language, clicks to download the resume, links to external project resources, author contact links and language switching. Only validated UTM referral tags are allowed in page addresses; arbitrary parameters are not intended to be collected. Session Replay, click maps and automatic link tracking are not used.',
          'When contacting the controller, the reply address, the content of an inquiry and other information voluntarily provided by the visitor may be processed. Clicking a contact link does not confirm that a message was sent. External websites and applications operate under their own privacy rules.',
        ],
      },
      {
        heading: 'Data processing operations and the role of Yandex',
        paragraphs: [
          'To obtain and analyse statistics, data may be automatically collected, recorded, organised, stored, retrieved, used, transferred for processing, de-identified, restricted, deleted or destroyed.',
          'Counter data is transferred to Yandex. Under the Metrica terms, Yandex processes visitor data on behalf of the controller and may also process it for purposes specified in the service terms under its own privacy policy. Links to these documents are provided below.',
        ],
      },
      {
        heading: 'Cookies and local storage',
        paragraphs: [
          'Metrica may use cookies and other browser identifiers to produce statistics after the visitor consents. The website uses localStorage to save the analytics choice (acceptance or refusal), the version of the terms, and the dates of the choice and its expiry. This record remains in the browser, is shared by RU and EN, and is not sent to the controller’s server.',
          'The choice is valid for six calendar months from the date it was made. When it expires or the terms materially change, the website asks the visitor to choose again. If storage is unavailable, the choice remains valid until the page is reloaded. Six months is the lifetime of the browser choice, not the retention period for analytics statistics or logs.',
        ],
      },
      {
        heading: 'Retention, deletion and data location',
        paragraphs: [
          'Data should be retained only as long as necessary for the relevant purpose, unless applicable requirements provide otherwise. Once the purpose is fulfilled or the basis for processing no longer exists, data is subject to deletion, destruction or another action required by law, taking mandatory retention periods and available processing tools into account.',
          'I am verifying how long Metrica statistics, inquiries, and technical logs from the VPS and hosting provider are retained, what the logs contain, how data is deleted, who receives it, where it is stored, and the conditions for any cross-border transfers.',
        ],
      },
      {
        heading: 'Data security',
        paragraphs: [
          'The website uses HTTPS, limits the data sent to Metrica, and enables analytics only with the visitor’s consent. I am verifying the infrastructure safeguards and who has access to the logs.',
        ],
      },
      {
        heading: 'Choice and withdrawal of consent',
        paragraphs: [
          'Analytics is enabled only after explicit consent. The choice can be changed at any time using “Cookie Settings” in the website footer. Withdrawing consent stops further analytics collection. It does not by itself delete previously transmitted data or previously set cookies.',
          'Visitors can also use the Yandex Metrica opt-out extension (linked below) or browser controls for cookies and site data. Clearing local storage will cause the website to request a choice again.',
        ],
      },
      {
        heading: 'Visitor rights',
        paragraphs: [
          'Under applicable law, visitors may request information about their data and its processing, ask for correction, restriction, blocking or deletion of data, withdraw consent, and lodge a complaint with a competent supervisory authority or court.',
          'To exercise these rights, send an inquiry to the controller at the address below. The controller may request the minimum information necessary to identify the person and locate the data, and handles inquiries in accordance with applicable law.',
        ],
      },
    ],
    contactHeading: 'Privacy inquiries',
    contactText: 'Describe your inquiry and, where necessary, provide information that can help locate the data relating to you. Controller contact:',
    sourcesHeading: 'Yandex documents and tools',
    sources: [
      { label: 'Yandex Metrica Terms of Use', href: 'https://yandex.ru/legal/metrica_termsofuse/en/' },
      { label: 'Yandex Privacy Policy', href: 'https://yandex.ru/legal/confidential/en/' },
      { label: 'Yandex Metrica opt-out extension', href: 'https://yandex.com/support/metrica/en/general/opt-out' },
    ],
  },
};
