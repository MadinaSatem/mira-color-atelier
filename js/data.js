// Всё, что меняется чаще всего: цены, варианты ответов и фотографии.
const CALCULATOR = {
  // Номер мастера в WhatsApp с кодом страны. Пробелы, скобки и + допустимы.
  // Пока строка пустая, WhatsApp предложит клиенту самому выбрать получателя.
  whatsappNumber: '',

  // Дополнительные контакты мастера: только имя пользователя, без @ и без ссылки.
  // Пока строка пустая, кнопка перехода в чат на странице не появляется.
  contacts: {
    telegram: '',
    instagram: '',
  },

  // Подпись под фотографией. Когда загрузите свои работы: 'Пример результата'.
  photoNote: 'Временное изображение',

  technique: [
    { name: 'AirTouch',               price: 14000, photo: 'airtouch.webp' },
    { name: 'Балаяж',                 price: 12000, photo: 'balayage.webp' },
    { name: 'Шатуш',                  price: 11500, photo: 'shatush.webp' },
    { name: 'Мелирование',            price: 10000, photo: 'highlights.webp' },
    { name: 'Тотал блонд',            price: 13000, photo: 'total-blonde.webp' },
    { name: 'Однотонное окрашивание', price: 6500,  photo: 'single-color.webp' },
    { name: 'Выход из тёмного',       price: 16000, photo: 'dark-to-light.webp' },
  ],

  length: [
    { name: 'До подбородка', price: 0 },
    { name: 'До плеч',       price: 0 },
    { name: 'Ниже плеч',     price: 2000 },
    { name: 'До лопаток',    price: 3000 },
    { name: 'Ниже лопаток',  price: 4000 },
  ],

  density: [
    { name: 'Редкие',       price: 0 },
    { name: 'Средняя',      price: 0 },
    { name: 'Густые',       price: 2000 },
    { name: 'Очень густые', price: 3500 },
  ],

  // Цвет и история попадают в заявку, но на стоимость не влияют.
  color: [
    { name: 'Блонд',      hex: '#d9c6a5' },
    { name: 'Русый',      hex: '#a18a70' },
    { name: 'Каштановый', hex: '#76513c' },
    { name: 'Тёмный',     hex: '#49372f' },
    { name: 'Чёрный',     hex: '#282321' },
  ],

  history: [
    { name: 'Натуральные' },
    { name: 'Ранее окрашенные' },
    { name: 'Есть осветлённые участки' },
    { name: 'Есть бытовая краска' },
    { name: 'Не знаю' },
  ],

  // Что выбрано при открытии страницы (номер варианта, счёт с нуля).
  defaults: { technique: 0, length: 2, density: 1, color: 1, history: 0 },
};
