(() => {
  const PHOTO_DIR = 'assets/images/web/techniques/';
  const $ = id => document.getElementById(id);
  const rubles = value => value.toLocaleString('ru-RU') + '\u00a0₽';

  // WhatsApp Click to Chat принимает номер только цифрами: 8 (9xx) → 79xx.
  const whatsappNumber = CALCULATOR.whatsappNumber
    .replace(/\D/g, '')
    .replace(/^8(?=\d{10}$)/, '7');
  const SEND_HINT = whatsappNumber
    ? 'Откроется WhatsApp с готовым текстом. Проверьте его и нажмите «Отправить».'
    : 'Откроется WhatsApp с готовым текстом. Выберите получателя и нажмите «Отправить».';

  // Ссылка только открывает чат с черновиком. Сообщение отправляет сам клиент.
  const whatsappUrl = text =>
    'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(text);

  // Прямые ссылки на чат. Telegram подставляет текст заявки сам,
  // Instagram этого не умеет, поэтому клиент вставляет скопированный текст.
  const CHATS = {
    telegram: {
      label: 'Написать в Telegram',
      url: (user, text) => 'https://t.me/' + user + '?text=' + encodeURIComponent(text),
    },
    instagram: {
      label: 'Написать в Instagram',
      url: user => 'https://ig.me/m/' + user,
    },
  };
  const chatLinks = [];

  const state = { ...CALCULATOR.defaults };
  const selected = group => CALCULATOR[group][state[group]];

  // Группа вариантов — обычные радиокнопки, оформленные через CSS.
  function renderGroup(group, className, decorate) {
    CALCULATOR[group].forEach((option, index) => {
      const label = document.createElement('label');
      label.className = className;

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = group;
      input.value = index;
      input.checked = index === state[group];
      input.addEventListener('change', () => {
        state[group] = index;
        update();
      });

      const text = document.createElement('span');
      text.textContent = option.name;

      label.append(input, text);
      if (decorate) decorate(label, option);
      $(group).append(label);
    });
  }

  function addPrice(label, option) {
    const price = document.createElement('em');
    price.textContent = 'от ' + rubles(option.price);
    label.append(price);
  }

  function addSwatch(label, option) {
    const swatch = document.createElement('i');
    swatch.style.background = option.hex;
    label.querySelector('span').before(swatch);
  }

  function calculateTotal() {
    return selected('technique').price + selected('length').price + selected('density').price;
  }

  function buildRequest(total) {
    return [
      'Здравствуйте! Хочу записаться на консультацию в MIRA COLOR ATELIER.',
      'Техника: ' + selected('technique').name,
      'Длина: ' + selected('length').name,
      'Густота: ' + selected('density').name,
      'Исходный цвет: ' + selected('color').name,
      'История окрашивания: ' + selected('history').name,
      'Предварительная стоимость: ' + rubles(total),
    ].join('\n');
  }

  function updatePhoto() {
    const { name, photo } = selected('technique');
    const image = $('tech-photo');
    const src = PHOTO_DIR + photo;
    if (image.getAttribute('src') !== src) image.src = src;
    image.alt = name + '. ' + CALCULATOR.photoNote;
    $('photo-name').textContent = name;
    $('photo-note').textContent = CALCULATOR.photoNote;
  }

  function updateBreakdown() {
    const rows = [
      [selected('technique').name, rubles(selected('technique').price)],
      ['Длина: ' + selected('length').name.toLowerCase(), '+ ' + rubles(selected('length').price)],
      ['Густота: ' + selected('density').name.toLowerCase(), '+ ' + rubles(selected('density').price)],
    ];
    $('breakdown').replaceChildren(...rows.map(([term, value]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = term;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    }));
  }

  // Кнопки создаются только для контактов, заполненных в data.js.
  function renderContacts() {
    Object.entries(CHATS).forEach(([service, { label, url }]) => {
      const user = CALCULATOR.contacts[service].trim().replace(/^@/, '');
      if (!user) return;
      const link = document.createElement('a');
      link.textContent = label;
      link.target = '_blank';
      link.rel = 'noopener';
      link.addEventListener('click', copyRequest);
      chatLinks.push({ link, url: text => url(encodeURIComponent(user), text) });
      $('chat-links').append(link);
      $('footer-contact').append(' · @' + user);
    });
    $('chat-links').hidden = chatLinks.length === 0;
  }

  function update() {
    const total = calculateTotal();
    updatePhoto();
    updateBreakdown();
    $('price').textContent = rubles(total);
    const request = buildRequest(total);
    $('request-text').value = request;
    $('send').href = whatsappUrl(request);
    $('request-status').textContent = SEND_HINT;
    chatLinks.forEach(({ link, url }) => { link.href = url(request); });
    $('copy').textContent = 'Скопировать заявку';
  }

  async function copyRequest() {
    const field = $('request-text');
    let copied = false;
    try {
      await navigator.clipboard.writeText(field.value);
      copied = true;
    } catch {
      // Запасной способ для старых браузеров и страниц без HTTPS.
      field.select();
      copied = document.execCommand('copy');
    }
    $('copy').textContent = copied ? 'Заявка скопирована' : 'Скопировать заявку';
    $('request-status').textContent = copied
      ? 'Готово. Вставьте текст в личное сообщение мастеру.'
      : 'Не удалось скопировать. Выделите текст заявки и скопируйте вручную.';
  }

  renderGroup('technique', 'tech', addPrice);
  renderGroup('length', 'choice');
  renderGroup('density', 'choice');
  renderGroup('color', 'swatch', addSwatch);
  renderGroup('history', 'choice');
  $('copy').addEventListener('click', copyRequest);
  $('calculator').addEventListener('submit', event => event.preventDefault());
  renderContacts();
  update();

  // Загружаем остальные фото заранее, чтобы они сменялись без задержки.
  window.addEventListener('load', () => {
    CALCULATOR.technique.forEach(({ photo }) => { new Image().src = PHOTO_DIR + photo; });
  });
})();
