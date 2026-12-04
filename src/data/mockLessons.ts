import type { Lesson } from '../types/lesson'

const SAMPLE = {
  bunny: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  elephants: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  sintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  blazes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  escapes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  thumbBunny: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg',
  thumbElephants: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg',
  thumbSintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/Sintel.jpg',
  thumbBlazes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg',
  thumbEscapes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg',
}

export const mockLessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Как выстроить воронку продаж для онлайн-курса',
    module: 'Модуль 1 · Продукт и позиционирование',
    publishedAt: '2026-03-12',
    duration: '12:48',
    durationSeconds: 768,
    speaker: 'Алия Нурланова',
    contentType: 'lesson',
    videoUrl: SAMPLE.bunny,
    thumbnailUrl: SAMPLE.thumbBunny,
    watched: false,
    progress: 0.35,
    description:
      'Пошаговый разбор воронки продаж для онлайн-курса: от первого касания до оплаты. Узнаете, где обычно теряются заявки, какой lead magnet удерживает внимание и как выстроить прогрев без навязчивых CTA.',
    timecodes: [
      { id: 't1-1', time: 0, formattedTime: '00:00', title: 'Зачем нужна воронка и где теряются продажи' },
      { id: 't1-2', time: 95, formattedTime: '01:35', title: 'Карта касаний: от холодного трафика до оплаты' },
      { id: 't1-3', time: 240, formattedTime: '04:00', title: 'Lead magnet, который реально работает' },
      { id: 't1-4', time: 420, formattedTime: '07:00', title: 'Скрипт прогрева в Telegram и email' },
      { id: 't1-5', time: 600, formattedTime: '10:00', title: 'Чек-лист запуска воронки за 7 дней' },
    ],
    summary: {
      html: `
        <h3>Главная идея урока</h3>
        <p>Воронка — это не «магия CRM», а последовательность понятных шагов, где каждый касание отвечает на одно возражение и двигает человека ближе к покупке.</p>
        <h3>Что разберём</h3>
        <ul>
          <li>Как описать путь клиента от первого касания до оплаты</li>
          <li>Какой lead magnet удерживает внимание без «раздачи всего бесплатно»</li>
          <li>Где ставить CTA в контенте, чтобы не звучать навязчиво</li>
        </ul>
        <blockquote>Инсайт: если человек не купил, чаще всего вы не «плохо продали» — вы не закрыли конкретное возражение на нужном шаге.</blockquote>
        <div class="cta">
          <strong>Следующий шаг</strong>
          <p>Скачайте чек-лист и заполните 5 этапов своей воронки до следующего урока.</p>
        </div>
      `,
    },
    materials: [
      {
        id: 'm1-1',
        title: 'Презентация: Воронка онлайн-курса.pdf',
        type: 'pdf',
        size: '2.4 МБ',
        url: '#',
      },
      {
        id: 'm1-2',
        title: 'Чек-лист запуска воронки за 7 дней',
        type: 'checklist',
        size: '180 КБ',
        url: '#',
      },
      {
        id: 'm1-3',
        title: 'Шаблон воронки в Notion',
        type: 'notion',
        size: '—',
        url: '#',
      },
    ],
    comments: [
      {
        id: 'c1-1',
        author: 'Данияр Касымов',
        role: 'student',
        text: 'А как адаптировать воронку, если продукт стоит выше 150 000 ₸ и цикл сделки длинный?',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        likes: 4,
      },
      {
        id: 'c1-2',
        author: 'Алия Нурланова',
        role: 'author',
        text: 'Для длинного цикла добавьте промежуточную ценность: диагностика, мини-разбор, созвон. Не тяните сразу к оплате.',
        createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
        likes: 11,
      },
      {
        id: 'c1-3',
        author: 'Сабина Омарова',
        role: 'curator',
        text: 'В чате модуля есть разбор чужой воронки — можно взять как референс перед домашкой.',
        createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        likes: 2,
      },
    ],
  },
  {
    id: 'lesson-2',
    title: 'Мастер-класс: упаковка оффера за 60 минут',
    module: 'Модуль 1 · Продукт и позиционирование',
    publishedAt: '2026-03-15',
    duration: '10:54',
    durationSeconds: 654,
    speaker: 'Ерлан Төлеуов',
    contentType: 'masterclass',
    videoUrl: SAMPLE.elephants,
    thumbnailUrl: SAMPLE.thumbElephants,
    watched: true,
    progress: 1,
    description:
      'Практический мастер-класс по упаковке оффера: формула «результат + срок + доказательство», живые примеры и черновик оффера прямо во время урока. Подходит для курсов и B2B-услуг.',
    timecodes: [
      { id: 't2-1', time: 0, formattedTime: '00:00', title: 'Формула оффера: результат + срок + доказательство' },
      { id: 't2-2', time: 120, formattedTime: '02:00', title: 'Как убрать «воду» из описания курса' },
      { id: 't2-3', time: 300, formattedTime: '05:00', title: 'Практика: пишем оффер вслух' },
      { id: 't2-4', time: 480, formattedTime: '08:00', title: 'Типичные ошибки и быстрые правки' },
    ],
    summary: {
      html: `
        <h3>Зачем этот мастер-класс</h3>
        <p>Сильный оффер экономит бюджет на рекламу: человек сразу понимает, что получит и зачем это ему нужно сейчас.</p>
        <ul>
          <li>Разбираем структуру оффера на живых примерах</li>
          <li>Пишем черновик прямо во время урока</li>
          <li>Сверяем формулировки с возражениями аудитории</li>
        </ul>
        <blockquote>Инсайт: оффер работает, когда результат измерим и звучит словами клиента, а не терминами эксперта.</blockquote>
        <div class="cta">
          <strong>Практика</strong>
          <p>Заполните шаблон оффера и пришлите куратору до конца недели.</p>
        </div>
      `,
    },
    materials: [
      {
        id: 'm2-1',
        title: 'Шаблон оффера (Figma)',
        type: 'figma',
        size: '—',
        url: '#',
      },
      {
        id: 'm2-2',
        title: 'Примеры сильных и слабых формулировок.pdf',
        type: 'pdf',
        size: '1.1 МБ',
        url: '#',
      },
    ],
    comments: [
      {
        id: 'c2-1',
        author: 'Мадина Ермекова',
        role: 'student',
        text: 'Можно ли использовать эту формулу для B2B-услуг, а не только для курсов?',
        createdAt: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
        likes: 6,
      },
      {
        id: 'c2-2',
        author: 'Ерлан Төлеуов',
        role: 'author',
        text: 'Да. Замените «результат обучения» на бизнес-результат клиента — логика та же.',
        createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
        likes: 9,
      },
    ],
  },
  {
    id: 'lesson-3',
    title: 'Разбор кейса: запуск потока на 87 продаж',
    module: 'Модуль 2 · Запуски',
    publishedAt: '2026-03-20',
    duration: '14:48',
    durationSeconds: 888,
    speaker: 'Алия Нурланова',
    contentType: 'case',
    videoUrl: SAMPLE.sintel,
    thumbnailUrl: SAMPLE.thumbSintel,
    watched: false,
    progress: 0.12,
    description:
      'Разбор реального запуска: 87 оплат за 18 дней. Смотрим бюджет, прогрев, эфиры, точки потери заявок и метрики CAC / конверсия / LTV — с выводами, которые можно повторить в своём потоке.',
    timecodes: [
      { id: 't3-1', time: 0, formattedTime: '00:00', title: 'Контекст: ниша, оффер, бюджет' },
      { id: 't3-2', time: 150, formattedTime: '02:30', title: 'Что сработало в прогреве' },
      { id: 't3-3', time: 360, formattedTime: '06:00', title: 'Где потеряли заявки и как починили' },
      { id: 't3-4', time: 540, formattedTime: '09:00', title: 'Цифры: CAC, конверсия, LTV' },
      { id: 't3-5', time: 720, formattedTime: '12:00', title: 'Что повторить в своём запуске' },
    ],
    summary: {
      html: `
        <h3>Кейс в цифрах</h3>
        <p>За 18 дней команда собрала 87 оплат при бюджете на прогрев и рекламу около 1.2 млн ₸. Разбираем, какие решения дали основной прирост.</p>
        <ul>
          <li>Сегментация базы перед прогревом</li>
          <li>Живые эфиры с разбором вместо «мотивационных» стримов</li>
          <li>Ограниченное окно оплаты + бонус за ранний вход</li>
        </ul>
        <blockquote>Инсайт: рост продаж дал не новый креатив, а более точный ответ на возражение «мне сейчас некогда».</blockquote>
        <div class="cta">
          <strong>Примените у себя</strong>
          <p>Выпишите 3 шага из кейса, которые можно внедрить в ближайший запуск.</p>
        </div>
      `,
    },
    materials: [
      {
        id: 'm3-1',
        title: 'Сводка метрик запуска.pdf',
        type: 'pdf',
        size: '890 КБ',
        url: '#',
      },
      {
        id: 'm3-2',
        title: 'Скрипты эфиров и сторис',
        type: 'checklist',
        size: '240 КБ',
        url: '#',
      },
    ],
    comments: [
      {
        id: 'c3-1',
        author: 'Нурлан Беков',
        role: 'student',
        text: 'Какой процент базы дошёл до оплаты после эфира?',
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        likes: 3,
      },
    ],
  },
  {
    id: 'lesson-4',
    title: 'Скрипты продаж в Direct и WhatsApp',
    module: 'Модуль 2 · Запуски',
    publishedAt: '2026-03-24',
    duration: '00:15',
    durationSeconds: 15,
    speaker: 'Сабина Омарова',
    contentType: 'lesson',
    videoUrl: SAMPLE.blazes,
    thumbnailUrl: SAMPLE.thumbBlazes,
    watched: false,
    progress: 0,
    isLocked: true,
    description:
      'Готовые скрипты для Direct и WhatsApp: первое сообщение без давления, ответы на «дорого» и мягкое закрытие на созвон или оплату. PRO-урок с библиотекой шаблонов.',
    timecodes: [
      { id: 't4-1', time: 0, formattedTime: '00:00', title: 'Структура первого сообщения' },
      { id: 't4-2', time: 5, formattedTime: '00:05', title: 'Как отвечать на «дорого»' },
      { id: 't4-3', time: 10, formattedTime: '00:10', title: 'Закрытие на созвон или оплату' },
    ],
    summary: {
      html: `
        <h3>Короткий практический урок</h3>
        <p>Готовые формулировки для переписки, которые звучат по-человечески и ведут к следующему шагу.</p>
        <ul>
          <li>Открытие диалога без давления</li>
          <li>Работа с возражениями в 2–3 сообщения</li>
          <li>Мягкое закрытие на действие</li>
        </ul>
        <div class="cta">
          <strong>Скачайте скрипты</strong>
          <p>Адаптируйте шаблоны под свой тон коммуникации и сохраните в заметки менеджера.</p>
        </div>
      `,
    },
    materials: [
      {
        id: 'm4-1',
        title: 'Библиотека скриптов.pdf',
        type: 'pdf',
        size: '420 КБ',
        url: '#',
      },
    ],
    comments: [],
  },
  {
    id: 'lesson-5',
    title: 'Как удержать студента после оплаты',
    module: 'Модуль 3 · Сопровождение',
    publishedAt: '2026-03-28',
    duration: '00:15',
    durationSeconds: 15,
    speaker: 'Ерлан Төлеуов',
    contentType: 'lesson',
    videoUrl: SAMPLE.escapes,
    thumbnailUrl: SAMPLE.thumbEscapes,
    watched: false,
    progress: 0,
    isLocked: true,
    description:
      'Как удержать студента в первые дни после оплаты: welcome-цепочка, быстрый win, роль куратора и сигналы оттока. Карта касаний на 7 дней и чек-лист первых 48 часов.',
    timecodes: [
      { id: 't5-1', time: 0, formattedTime: '00:00', title: 'Первые 48 часов после оплаты' },
      { id: 't5-2', time: 6, formattedTime: '00:06', title: 'Онбординг без перегруза' },
      { id: 't5-3', time: 11, formattedTime: '00:11', title: 'Точки риска оттока' },
    ],
    summary: {
      html: `
        <h3>Удержание начинается сразу</h3>
        <p>Большинство возвратов и «тишины» случаются в первые дни. Показываем, как выстроить онбординг, который даёт быстрый win.</p>
        <ul>
          <li>Welcome-цепочка и первое задание</li>
          <li>Роль куратора в первые 7 дней</li>
          <li>Сигналы, что студент «отваливается»</li>
        </ul>
        <blockquote>Инсайт: удержание — это не мотивационные письма, а быстрый ощутимый прогресс.</blockquote>
        <div class="cta">
          <strong>Дальше</strong>
          <p>Составьте карту касаний на первые 7 дней и обсудите с куратором.</p>
        </div>
      `,
    },
    materials: [
      {
        id: 'm5-1',
        title: 'Карта онбординга (Notion)',
        type: 'notion',
        size: '—',
        url: '#',
      },
      {
        id: 'm5-2',
        title: 'Чек-лист первых 48 часов',
        type: 'checklist',
        size: '95 КБ',
        url: '#',
      },
    ],
    comments: [
      {
        id: 'c5-1',
        author: 'Айгерим С.',
        role: 'student',
        text: 'Есть ли шаблон welcome-письма под короткий интенсив на 5 дней?',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        likes: 1,
      },
      {
        id: 'c5-2',
        author: 'Сабина Омарова',
        role: 'curator',
        text: 'Да, добавлю в материалы модуля укороченную версию под интенсивы.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        likes: 5,
      },
    ],
  },
]
