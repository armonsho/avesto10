/* ==========================================================================
   AVESTO 10 — v3 KINETIC ENGINE
   Scroll-Scrubbed Motion · Tap-Reactive National Girih · Real TJ Map · VIP Pass
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. REGIONAL IMPACT DATA (RU / TJ / EN)
     ------------------------------------------------------------------------ */
  const REGIONS = {
    ru: {
      dushanbe: {
        eyebrow: 'Столица и РРП · Душанбе, Варзоб, Рудаки',
        title: 'Технологии, транспорт и умный город',
        items: [
          { n: 'Akia Avesto', d: 'Производство современных городских автобусов и электробусов Евро-5/6.' },
          { n: 'Artel Avesto & Composite T.A.', d: 'Бытовая техника нового поколения и стеклопластиковые трубы.' },
          { n: 'City Card, City Parking & NETS', d: 'Электронная оплата проезда, умные парковки и оптоволокно.' },
          { n: 'Siyoma & Ходжа Чилдиёр', d: 'Природная горная вода и переработка натурального гранита.' }
        ]
      },
      sughd: {
        eyebrow: 'Согдийская область · Гулистон и Худжанд',
        title: 'Горнорудная индустрия и логистика',
        items: [
          { n: 'Адрасманский ГОК', d: 'Глубокая модернизация с оборудованием из Швеции и Финляндии (до 2 млн тонн руды/год).' },
          { n: 'Логистический центр Согда', d: 'Современный ЖД- и складской хаб для экспорта и импорта.' }
        ]
      },
      khatlon: {
        eyebrow: 'Хатлонская область · Дангара',
        title: 'Агропромышленный прорыв',
        items: [
          { n: 'Агрокомплекс «Мармари»', d: 'Крупнейшее современное птицеводство и переработка по мировым стандартам.' },
          { n: 'Развитие региона', d: 'Сотни стабильных рабочих мест и вклад в продовольственную безопасность.' }
        ]
      },
      gbao: {
        eyebrow: 'ГБАО и масштаб всей страны',
        title: 'Инфраструктура, объединяющая Таджикистан',
        items: [
          { n: 'City Line', d: 'Дорожная разметка термопластиком по международным стандартам безопасности.' },
          { n: 'Международные партнёрства', d: 'Совместные предприятия с Турцией, Узбекистаном, Азербайджаном, Китаем и ОАЭ.' }
        ]
      }
    },
    tj: {
      dushanbe: {
        eyebrow: 'Пойтахт ва НТҶ · Душанбе, Варзоб, Рӯдакӣ',
        title: 'Технология, нақлиёт ва шаҳри ҳушманд',
        items: [
          { n: 'Akia Avesto', d: 'Истеҳсоли автобусҳои муосир ва электробусҳои Евро-5/6.' },
          { n: 'Artel Avesto & Composite T.A.', d: 'Техникаи маишии насли нав ва қубурҳои шишапластикӣ.' },
          { n: 'City Card, City Parking & NETS', d: 'Пардохти электронӣ, таваққуфгоҳҳои ҳушманд ва интернети нахӣ.' },
          { n: 'Siyoma & Хоҷа Чилдиёр', d: 'Оби софи кӯҳӣ ва коркарди санги гранит.' }
        ]
      },
      sughd: {
        eyebrow: 'Вилояти Суғд · Гулистон ва Хуҷанд',
        title: 'Саноати кӯҳӣ ва логистика',
        items: [
          { n: 'Комбинати маъдани Адрасмон', d: 'Навсозии корхона бо таҷҳизоти Шветсия ва Финляндия.' },
          { n: 'Маркази логистикии Суғд', d: 'Маркази муосири роҳи оҳан ва содирот.' }
        ]
      },
      khatlon: {
        eyebrow: 'Вилояти Хатлон · Данғара',
        title: 'Пешрафти агросаноатӣ',
        items: [
          { n: 'Маҷмааи «Мармарӣ»', d: 'Истеҳсоли муосири паррандапарварӣ ва коркарди ғизо.' },
          { n: 'Рушди минтақа', d: 'Садҳо ҷойи кории нав барои сокинони вилоят.' }
        ]
      },
      gbao: {
        eyebrow: 'ВМКБ ва саросари кишвар',
        title: 'Инфрасохтори пайвандгари Тоҷикистон',
        items: [
          { n: 'City Line', d: 'Хатгузории муосири роҳҳо барои бехатарии ҳаракат.' },
          { n: 'Шарикии байналмилалӣ', d: 'Корхонаҳои муштарак бо шарикони ҷаҳонӣ.' }
        ]
      }
    },
    en: {
      dushanbe: {
        eyebrow: 'Capital & RRP · Dushanbe, Varzob, Rudaki',
        title: 'Smart City, Transit & Industry',
        items: [
          { n: 'Akia Avesto', d: 'Euro-5/6 urban buses and electric public transit manufactured in Dushanbe.' },
          { n: 'Artel Avesto & Composite T.A.', d: 'Next-gen appliances and fiberglass infrastructure pipes.' },
          { n: 'City Card, City Parking & NETS', d: 'Automated transit payments, smart parking, and GPON fiber.' },
          { n: 'Siyoma & Khoja Childiyor', d: 'Pure mountain water and natural granite processing.' }
        ]
      },
      sughd: {
        eyebrow: 'Sughd Region · Guliston & Khujand',
        title: 'Mining & Export Logistics',
        items: [
          { n: 'Adrasman Mining Plant', d: 'Modernized with Swedish & Finnish machinery (up to 2M tonnes/year).' },
          { n: 'Sughd Logistics Center', d: 'Rail-connected trade & warehousing hub.' }
        ]
      },
      khatlon: {
        eyebrow: 'Khatlon Region · Dangara',
        title: 'Agro-Industrial Scale',
        items: [
          { n: 'Marmari Agro Complex', d: 'Flagship poultry & food processing complex built to global standards.' },
          { n: 'Regional Growth', d: 'Hundreds of local jobs strengthening domestic food security.' }
        ]
      },
      gbao: {
        eyebrow: 'GBAO & Nationwide Reach',
        title: 'Connecting All of Tajikistan',
        items: [
          { n: 'City Line', d: 'German-engineered thermoplastic road markings across major highways.' },
          { n: 'Global Joint Ventures', d: 'Partnerships across Turkey, Uzbekistan, Azerbaijan, China, and UAE.' }
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. UI TRANSLATIONS
     ------------------------------------------------------------------------ */
  const I18N = {
    ru: {
      'hxt.sub': 'Юбилейный хронометр', 'hxt.city': 'Душанбе', 'hxt.l1': 'Десять лет', 'hxt.l2': 'созидания', 'hx.years': 'лет', 'hx.hour': 'час', 'hx.month': 'декабря', 'hx.min': 'мин', 'hx.sec': 'сек', 'hx.left': 'до вечера',
      'st.1': '<em>10</em> лет<br />созидания',
      'st.2': '<em>22</em> компании.<br /><em>4</em> региона.<br />Одна страна.',
      'st.3': 'Заводы, дороги<br />и города',
      'st.4': 'И один вечер,<br />чтобы сказать<br /><em>спасибо</em>',
      'dr.kicker': 'Сохраните дату', 'cd.d': 'дней', 'cd.h': 'часов', 'cd.m': 'минут', 'cd.s': 'секунд',
      'hero.for': 'Персональное приглашение для', 'hero.holding': 'ҶДММ «Авесто Гуруҳ»',
      'hero.yearsWord': 'ЛЕТ СОЗИДАНИЯ', 'hero.monthYear': 'ДЕКАБРЯ 2026', 'hero.placeOnly': 'Grand Hall, Душанбе',
      'hero.btn1': 'Смотреть наш вклад ↓', 'hero.btn2': 'Получить билет',
      'hero.tapHint': 'Нажмите в любом месте экрана или листайте вниз',
      'map.kicker': '02 · Вклад за 10 лет', 'map.title': 'ОТ СОГДА<br />ДО ПАМИРА',
      'map.sub': 'Нажмите на любой регион Таджикистана, чтобы увидеть наши проекты.',
      'reg.dushanbe': 'Душанбе и РРП', 'reg.sughd': 'Согд', 'reg.khatlon': 'Хатлон', 'reg.gbao': 'ГБАО / Страна',
      'ev.kicker': '01 · Торжественный вечер', 'ev.title': '27 ДЕКАБРЯ<br />GRAND HALL',
      'ev.quote': 'Есть события, которые становятся частью истории. И есть люди, благодаря которым эта история продолжается. Будем рады разделить 10-летие AVESTO GROUP вместе с вами!',
      'ev.lblTime': 'Сбор гостей', 'ev.lblDress': 'Дресс-код', 'ev.lblTable': 'Ваш стол', 'ev.lblSeat': 'Место',
      'ev.btnMap': 'Схема зала Grand Hall', 'ev.btnCal': '+ Добавить в календарь',
      'ag.1': 'Встреча гостей, приветственные напитки и фотозона',
      'ag.2': 'Торжественное открытие юбилейного вечера',
      'ag.3': 'История компании, достижения и поздравления',
      'ag.4': 'Праздничный ужин и тёплое общение',
      'ag.5': 'Живая музыка и мастера искусств Таджикистана',
      'ag.6': 'Музыка, общение и памятные фотографии',
      'rsvp.title': 'ВЫ С НАМИ?', 'rsvp.sub': 'Подтвердите участие и сразу получите цифровой VIP-пропуск.',
      'f.yes': 'Да, с радостью приду', 'f.no': 'К сожалению, не смогу',
      'f.halal': 'Меню: Халяль', 'f.veg': 'Меню: Вегетарианское',
      'f.submit': 'Получить электронный VIP-билет', 'f.err': 'Пожалуйста, укажите имя и фамилию.',
      'p.guest': 'Гость', 'p.date': 'Дата', 'p.hall': 'Зал', 'p.save': 'Сохранить / Печать', 'p.edit': 'Изменить',
      'dec.title': 'Спасибо за ответ!', 'dec.desc': 'Будем рады видеть вас на будущих встречах AVESTO GROUP.',
      'm.title': 'Схема рассадки', 'm.you': 'Ваш стол', 'm.other': 'Другие столы'
    },
    tj: {
      'hxt.sub': 'Хронометри юбилейӣ', 'hxt.city': 'Душанбе', 'hxt.l1': 'Даҳ соли', 'hxt.l2': 'бунёдкорӣ', 'hx.years': 'сол', 'hx.hour': 'соат', 'hx.month': 'декабр', 'hx.min': 'дақ', 'hx.sec': 'сон', 'hx.left': 'то шом',
      'st.1': '<em>10</em> соли<br />созандагӣ',
      'st.2': '<em>22</em> ширкат.<br /><em>4</em> минтақа.<br />Як кишвар.',
      'st.3': 'Корхонаҳо, роҳҳо<br />ва шаҳрҳо',
      'st.4': 'Ва як шом,<br />то бигӯем<br /><em>ташаккур</em>',
      'dr.kicker': 'Санаро дар хотир доред', 'cd.d': 'рӯз', 'cd.h': 'соат', 'cd.m': 'дақиқа', 'cd.s': 'сония',
      'hero.for': 'Даъватномаи расмӣ барои', 'hero.holding': 'ҶДММ «Авесто Гуруҳ»',
      'hero.yearsWord': 'СОЛИ СОЗАНДАГӢ', 'hero.monthYear': 'ДЕКАБРИ 2026', 'hero.placeOnly': 'Grand Hall, Душанбе',
      'hero.btn1': 'Саҳми мо дар 10 сол ↓', 'hero.btn2': 'Гирифтани билет',
      'hero.tapHint': 'Ба ҳар ҷои экран пахш кунед ё ба поён ҳаракат диҳед',
      'map.kicker': '02 · Саҳм дар 10 сол', 'map.title': 'АЗ СУҒД<br />ТО ПОМИР',
      'map.sub': 'Ба ҳар минтақаи Тоҷикистон пахш кунед, то лоиҳаҳои моро бубинед.',
      'reg.dushanbe': 'Душанбе ва НТҶ', 'reg.sughd': 'Суғд', 'reg.khatlon': 'Хатлон', 'reg.gbao': 'ВМКБ / Кишвар',
      'ev.kicker': '01 · Шоми ҷашнӣ', 'ev.title': '27 ДЕКАБР<br />GRAND HALL',
      'ev.quote': 'Рӯйдодҳое ҳастанд, ки бахши таърих мегарданд. Хушҳол хоҳем шуд 10-солагии ҶДММ «Авесто Гуруҳ»-ро якҷо бо шумо ҷашн бигирем!',
      'ev.lblTime': 'Оғоз', 'ev.lblDress': 'Дресс-код', 'ev.lblTable': 'Мизи шумо', 'ev.lblSeat': 'Ҷой',
      'ev.btnMap': 'Нақшаи толори Grand Hall', 'ev.btnCal': '+ Илова ба тақвим',
      'ag.1': 'Пазироии меҳмонон, нӯшокиҳо ва аксбардорӣ',
      'ag.2': 'Ифтитоҳи расмии шоми ҷашнӣ',
      'ag.3': 'Таърихи ширкат, дастовардҳо ва табрикот',
      'ag.4': 'Зиёфати идона ва суҳбати гарм',
      'ag.5': 'Мусиқии зинда ва устодони санъати Тоҷикистон',
      'ag.6': 'Мусиқӣ, муошират ва аксҳои хотиравӣ',
      'rsvp.title': 'ШУМО БО МОЕД?', 'rsvp.sub': 'Иштирокро тасдиқ кунед ва билети электронии VIP гиред.',
      'f.yes': 'Бале, бо хушҳолӣ', 'f.no': 'Мутаассифона, не',
      'f.halal': 'Таом: Ҳалол', 'f.veg': 'Таом: Гиёҳхорӣ',
      'f.submit': 'Гирифтани билети VIP', 'f.err': 'Лутфан ном ва насаби худро ворид кунед.',
      'p.guest': 'Меҳмон', 'p.date': 'Сана', 'p.hall': 'Толор', 'p.save': 'Сабт / Чоп', 'p.edit': 'Тағйир',
      'dec.title': 'Ташаккур барои посух!', 'dec.desc': 'Дар вохӯриҳои ояндаи AVESTO GROUP шуморо интизорем.',
      'm.title': 'Нақшаи мизҳо', 'm.you': 'Мизи шумо', 'm.other': 'Дигар мизҳо'
    },
    en: {
      'hxt.sub': 'Jubilee chronometer', 'hxt.city': 'Dushanbe', 'hxt.l1': 'Ten years', 'hxt.l2': 'of creation', 'hx.years': 'years', 'hx.hour': 'hrs', 'hx.month': 'December', 'hx.min': 'min', 'hx.sec': 'sec', 'hx.left': 'to the evening',
      'st.1': '<em>10</em> years<br />of building',
      'st.2': '<em>22</em> companies.<br /><em>4</em> regions.<br />One country.',
      'st.3': 'Factories, roads<br />and cities',
      'st.4': 'And one evening<br />to say<br /><em>thank you</em>',
      'dr.kicker': 'Save the date', 'cd.d': 'days', 'cd.h': 'hours', 'cd.m': 'minutes', 'cd.s': 'seconds',
      'hero.for': 'Personal invitation for', 'hero.holding': 'Avesto Group LLC',
      'hero.yearsWord': 'YEARS OF IMPACT', 'hero.monthYear': 'DECEMBER 2026', 'hero.placeOnly': 'Grand Hall, Dushanbe',
      'hero.btn1': 'Explore 10-Year Impact ↓', 'hero.btn2': 'Get VIP Pass',
      'hero.tapHint': 'Tap anywhere on screen or scroll to explore',
      'map.kicker': '02 · 10-Year Impact', 'map.title': 'FROM SUGHD<br />TO PAMIR',
      'map.sub': 'Tap any region of Tajikistan to explore our flagship projects.',
      'reg.dushanbe': 'Dushanbe & RRP', 'reg.sughd': 'Sughd', 'reg.khatlon': 'Khatlon', 'reg.gbao': 'GBAO / Nation',
      'ev.kicker': '01 · Anniversary Gala', 'ev.title': 'DECEMBER 27<br />GRAND HALL',
      'ev.quote': 'Some moments become history — made possible by the people who build it. We are honored to celebrate 10 years of AVESTO GROUP with you!',
      'ev.lblTime': 'Doors Open', 'ev.lblDress': 'Dress Code', 'ev.lblTable': 'Your Table', 'ev.lblSeat': 'Seat',
      'ev.btnMap': 'Grand Hall Seating Plan', 'ev.btnCal': '+ Add to Calendar',
      'ag.1': 'Guest arrival, welcome drinks & photography',
      'ag.2': 'Official opening ceremony of the gala',
      'ag.3': 'Company story, achievements & tributes',
      'ag.4': 'Celebration dinner & warm conversation',
      'ag.5': 'Live music & Tajik classical artistry',
      'ag.6': 'Music, networking & memorable moments',
      'rsvp.title': 'JOIN US?', 'rsvp.sub': 'Confirm your attendance to unlock your holographic VIP Pass.',
      'f.yes': 'Yes, delighted to attend', 'f.no': 'Regretfully unable',
      'f.halal': 'Menu: Halal', 'f.veg': 'Menu: Vegetarian',
      'f.submit': 'Generate Digital VIP Pass', 'f.err': 'Please enter your full name.',
      'p.guest': 'Guest', 'p.date': 'Date', 'p.hall': 'Venue', 'p.save': 'Save / Print', 'p.edit': 'Edit',
      'dec.title': 'Thank you for letting us know', 'dec.desc': 'We look forward to welcoming you at future AVESTO GROUP gatherings.',
      'm.title': 'Grand Hall Seating', 'm.you': 'Your Table', 'm.other': 'Other Tables'
    }
  };

  let currentLang = 'ru';
  let activeRegion = 'dushanbe';
  let selectedAttendance = 'yes';
  let selectedDiet = 'halal';

  /* ------------------------------------------------------------------------
     3. URL PERSONALIZATION (?guest=...&table=04&seat=07)
     ------------------------------------------------------------------------ */
  const params = new URLSearchParams(window.location.search);
  const initialGuest = params.get('guest') || '';
  const reservedTable = (params.get('table') || '04').padStart(2, '0');
  const reservedSeat = (params.get('seat') || '07').padStart(2, '0');

  const heroGuestEl = document.getElementById('hero-guest-name');
  const nameInput = document.getElementById('f-name');
  document.getElementById('seat-table-val').textContent = `№ ${reservedTable}`;
  document.getElementById('seat-num-val').textContent = `№ ${reservedSeat}`;

  if (initialGuest) {
    heroGuestEl.textContent = initialGuest;
    nameInput.value = initialGuest;
  }

  /* ------------------------------------------------------------------------
     4. TAP / CLICK REACTIVE NATIONAL GIRIH ORNAMENT BLOOM
     ------------------------------------------------------------------------ */
  const tapLayer = document.getElementById('tap-ornament-layer');
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, input, .modal__card')) return;
    const star = document.createElement('div');
    star.className = 'tap-star';
    star.style.left = `${e.clientX}px`;
    star.style.top = `${e.clientY}px`;
    star.innerHTML = `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="22" width="52" height="52" rx="8" stroke="url(#avGrad)" stroke-width="1.6"/>
        <rect x="22" y="22" width="52" height="52" rx="8" transform="rotate(45 48 48)" stroke="url(#avGrad)" stroke-width="1.6"/>
        <circle cx="48" cy="48" r="10" stroke="url(#avGrad)" stroke-width="1.2"/>
      </svg>`;
    tapLayer.appendChild(star);
    setTimeout(() => star.remove(), 980);
  });

  /* ------------------------------------------------------------------------
     4B. HERO 3D MORPH (LOGO <-> 10 YEARS) & SHIMMERING WATERMARK CYCLE
     ------------------------------------------------------------------------ */
  const morphStage = document.getElementById('morph-stage');
  const morphSlides = Array.from(document.querySelectorAll('.morph-slide'));
  let morphIdx = 0;

  function toggleMorph() {
    if (morphSlides.length < 2) return;
    morphIdx = (morphIdx + 1) % morphSlides.length;
    morphSlides.forEach((s, i) => s.classList.toggle('is-active', i === morphIdx));
  }

  let morphTimer = setInterval(toggleMorph, 3200);
  if (morphStage) {
    morphStage.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMorph();
      clearInterval(morphTimer);
      morphTimer = setInterval(toggleMorph, 3200);
    });
  }

  const wmPhrases = Array.from(document.querySelectorAll('.wm-phrase'));
  let wmIdx = 0;
  if (wmPhrases.length > 1) {
    setInterval(() => {
      wmIdx = (wmIdx + 1) % wmPhrases.length;
      wmPhrases.forEach((p, i) => p.classList.toggle('is-active', i === wmIdx));
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     5. HUGE REAL VECTOR TAJIKISTAN MAP — AUTO-TOUR + HOVER / TAP POPOVER
     ------------------------------------------------------------------------ */
  const mapPopover = document.getElementById('map-popover');
  const mapStage = document.getElementById('map-canvas');
  const rsEyebrow = document.getElementById('rs-eyebrow');
  const rsTitle = document.getElementById('rs-title');
  const rsList = document.getElementById('rs-list');
  const REGION_ORDER = ['dushanbe', 'sughd', 'khatlon', 'gbao'];
  let pinnedRegion = null;
  let userHoveringMap = false;
  let tourIdx = 0;

  let popoverTimer = null;
  function showRegion(key, immediate = false) {
    activeRegion = key;
    const data = REGIONS[currentLang][key];
    if (!data) return;

    document.querySelectorAll('.tj-region, .tj-pin, .reg-rect').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.region === key);
    });

    const fillContent = () => {
      rsEyebrow.textContent = data.eyebrow;
      rsTitle.textContent = data.title;
      rsList.innerHTML = data.items
        .map((it, i) => `<div class="rs-item" style="--ri-d:${(i * 0.08).toFixed(2)}s"><strong>${it.n}</strong><span>${it.d}</span></div>`)
        .join('');
    };

    clearTimeout(popoverTimer);
    if (immediate || !mapPopover.classList.contains('is-open')) {
      fillContent();
      mapPopover.classList.remove('is-switching');
      mapPopover.classList.add('is-open');
      return;
    }

    mapPopover.classList.add('is-switching');
    popoverTimer = setTimeout(() => {
      fillContent();
      mapPopover.classList.remove('is-switching');
    }, 240);
  }

  // Automatic living tour of Tajikistan regions even without interaction!
  showRegion(REGION_ORDER[0], true);
  setInterval(() => {
    if (pinnedRegion || userHoveringMap) return;
    tourIdx = (tourIdx + 1) % REGION_ORDER.length;
    showRegion(REGION_ORDER[tourIdx]);
  }, 4200);

  document.querySelectorAll('.tj-region, .tj-pin, .reg-rect').forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        userHoveringMap = true;
        showRegion(el.dataset.region);
      }
    });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = el.dataset.region;
      pinnedRegion = pinnedRegion === key ? null : key;
      showRegion(key);
    });
  });

  if (mapStage) {
    mapStage.addEventListener('pointerleave', () => { userHoveringMap = false; });
  }
  document.querySelectorAll('.region-chips').forEach((bar) => {
    bar.addEventListener('pointerleave', () => { userHoveringMap = false; });
  });
  document.addEventListener('click', (e) => {
    if (pinnedRegion && !e.target.closest('.tj-region, .tj-pin, .reg-rect, .map-popover')) {
      pinnedRegion = null;
    }
  });

  /* ------------------------------------------------------------------------
     6. TRILINGUAL SWITCHER (RU / TJ / EN)
     ------------------------------------------------------------------------ */
  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : 'ru';
    document.documentElement.lang = currentLang === 'tj' ? 'tg' : currentLang;
    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) {
        if (dict[k].includes('<br')) el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });

    if (!initialGuest && !nameInput.value.trim()) {
      heroGuestEl.textContent = currentLang === 'tj' ? 'Меҳмони арҷманд' : currentLang === 'en' ? 'Honored Guest' : 'Почётный гость';
    }

    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === currentLang));
    if (mapPopover.classList.contains('is-open')) showRegion(activeRegion);
    if (typeof window.__avestoMotionRefresh === 'function') window.__avestoMotionRefresh();
  }

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  applyLang('ru');

  /* ------------------------------------------------------------------------
     7. SCROLL-SCRUBBED CHOREOGRAPHY (60fps rAF)
     ------------------------------------------------------------------------ */
  const progressLine = document.getElementById('progress-line');
  const cornerEmblem = document.getElementById('corner-emblem');
  const heroGirih = document.getElementById('hero-girih');
  const monumentalTen = document.getElementById('monumental-ten');
  const horizonArc = document.getElementById('hero-horizon-arc');
  const marqueeTrack = document.getElementById('marquee-track');
  const orbs = document.querySelectorAll('[data-parallax]');
  const scenes = document.querySelectorAll('.scene');
  const railDots = document.querySelectorAll('.rail-dot');

  let rafPending = false;
  function updateScrollChoreography() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, (y / maxScroll) * 100);
    progressLine.style.width = `${pct}%`;

    // National emblem rotates continuously with scroll!
    if (cornerEmblem) {
      cornerEmblem.style.transform = `rotate(${y * 0.16}deg)`;
    }

    // Active scene dot on right rail
    let currentId = 's-hero';
    scenes.forEach((sc) => {
      if (sc.getBoundingClientRect().top <= window.innerHeight * 0.45) currentId = sc.id;
    });
    railDots.forEach((d) => d.classList.toggle('is-active', d.dataset.section === currentId));

    rafPending = false;
  }

  window.addEventListener('scroll', () => {
    if (!rafPending) {
      requestAnimationFrame(updateScrollChoreography);
      rafPending = true;
    }
  }, { passive: true });
  updateScrollChoreography();

  /* ------------------------------------------------------------------------
     7B. ORGANIC FLOATING COMPANY CONSTELLATION + SEQUENTIAL SCALE SPOTLIGHT
     ------------------------------------------------------------------------ */
  const constellation = document.getElementById('company-constellation');
  const floatCos = Array.from(document.querySelectorAll('.float-co'));
  const coScales = floatCos.map(() => 1);
  let spotlightIdx = 0;
  let ptrX = -999, ptrY = -999;

  if (floatCos.length) {
    floatCos[0].classList.add('is-spotlight');
    let spotlightTimer = setInterval(nextSpotlight, 1350);
    function nextSpotlight() {
      floatCos[spotlightIdx].classList.remove('is-spotlight');
      spotlightIdx = (spotlightIdx + 1) % floatCos.length;
      floatCos[spotlightIdx].classList.add('is-spotlight');
    }
    floatCos.forEach((el, idx) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        floatCos[spotlightIdx].classList.remove('is-spotlight');
        spotlightIdx = idx;
        floatCos[spotlightIdx].classList.add('is-spotlight');
        clearInterval(spotlightTimer);
        spotlightTimer = setInterval(nextSpotlight, 1350);
      });
    });
  }

  if (constellation) {
    constellation.addEventListener('pointermove', (e) => {
      const r = constellation.getBoundingClientRect();
      ptrX = e.clientX - r.left;
      ptrY = e.clientY - r.top;
    });
    constellation.addEventListener('pointerleave', () => { ptrX = -999; ptrY = -999; });
  }

  function animateConstellation(ts) {
    const t = ts * 0.00048;
    const isMob = window.innerWidth <= 640;
    const ampX = isMob ? 5 : 20;
    const ampY = isMob ? 4 : 11;
    const spotScale = isMob ? 1.24 : 1.34;

    floatCos.forEach((el, i) => {
      const fx = parseFloat(el.dataset.fx || '0.5');
      const fy = parseFloat(el.dataset.fy || '0.7');
      const ph = parseFloat(el.dataset.phase || '0');
      let dx = Math.sin(t * fx + ph) * ampX;
      let dy = Math.cos(t * fy + ph * 1.3) * ampY;

      const targetScale = el.classList.contains('is-spotlight') ? spotScale : 1.0;
      coScales[i] += (targetScale - coScales[i]) * 0.07;

      if (!isMob && ptrX > -500 && constellation) {
        const cr = constellation.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        const cx = er.left - cr.left + er.width / 2;
        const cy = er.top - cr.top + er.height / 2;
        const vx = cx - ptrX;
        const vy = cy - ptrY;
        const dist = Math.hypot(vx, vy);
        if (dist < 140 && dist > 1) {
          const push = ((140 - dist) / 140) * 16;
          dx += (vx / dist) * push;
          dy += (vy / dist) * push;
        }
      }
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${coScales[i].toFixed(3)})`;
    });
    if (coVisible) requestAnimationFrame(animateConstellation); else coRunning = false;
  }
  // анимация созвездия крутится только когда блок на экране
  let coVisible = false, coRunning = false;
  if (floatCos.length && constellation) {
    new IntersectionObserver((es) => {
      coVisible = es[0].isIntersecting;
      if (coVisible && !coRunning) { coRunning = true; requestAnimationFrame(animateConstellation); }
    }, { rootMargin: '100px' }).observe(constellation);
  }

  // Scroll-triggered kinetic reveals (re-triggers smoothly when scrolling into view)
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > 0 && !entry.target.classList.contains('map-stage-full')) {
          // ушёл вниз за экран — сбрасываем, чтобы при повторном скролле снова «всплыл»
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.kinetic-reveal').forEach((el) => revealObs.observe(el));

  // Autonomous living highlight wave scanning through the Evening Program rows!
  const agRows = Array.from(document.querySelectorAll('.ag-row'));
  let agIdx = 0;
  if (agRows.length) {
    setInterval(() => {
      agRows.forEach((r, i) => r.classList.toggle('is-pulse', i === agIdx));
      agIdx = (agIdx + 1) % agRows.length;
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     8. COUNTDOWN & .ICS CALENDAR
     ------------------------------------------------------------------------ */
  const targetTs = new Date('2026-12-27T18:00:00+05:00').getTime();
  const cdEl = document.getElementById('hero-cd');
  function tickCd() {
    const diff = Math.max(0, targetTs - Date.now());
    const d = String(Math.floor(diff / 86400000)).padStart(2, '0');
    const h = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    const m = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    cdEl.textContent = `${d}д : ${h}ч : ${m}м`;
  }
  tickCd();
  setInterval(tickCd, 30000);

  document.getElementById('download-ics-btn').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Avesto Group//10 Years//EN',
      'BEGIN:VEVENT', 'DTSTART:20261227T130000Z', 'DTEND:20261227T180000Z',
      'SUMMARY:AVESTO GROUP — 10 Years Gala',
      'LOCATION:Grand Hall, Dushanbe',
      `DESCRIPTION:Table #${reservedTable}, Seat #${reservedSeat}. Black Tie.`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'Avesto-10-Years.ics'; a.click();
    URL.revokeObjectURL(url);
  });

  /* ------------------------------------------------------------------------
     9. SEATING MODAL
     ------------------------------------------------------------------------ */
  const seatingModal = document.getElementById('seating-modal');
  const tablesLayer = document.getElementById('tables-layer');
  [
    { id: '01', x: 115, y: 120, vip: true }, { id: '02', x: 238, y: 120, vip: true },
    { id: '03', x: 362, y: 120, vip: true }, { id: '04', x: 485, y: 120, vip: true },
    { id: '05', x: 115, y: 200, vip: false }, { id: '06', x: 238, y: 200, vip: false },
    { id: '07', x: 362, y: 200, vip: false }, { id: '08', x: 485, y: 200, vip: false },
    { id: '09', x: 115, y: 278, vip: false }, { id: '10', x: 238, y: 278, vip: false },
    { id: '11', x: 362, y: 278, vip: false }, { id: '12', x: 485, y: 278, vip: false }
  ].forEach((t) => {
    const isYou = t.id === reservedTable;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', t.x); c.setAttribute('cy', t.y); c.setAttribute('r', isYou ? '23' : '20');
    c.setAttribute('fill', isYou ? '#7FDFAC' : t.vip ? '#1C8C58' : '#CAE4D6');
    g.appendChild(c);
    const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    txt.setAttribute('x', t.x); txt.setAttribute('y', t.y + 4); txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('fill', isYou ? '#052218' : t.vip ? '#FFFFFF' : '#08241B');
    txt.setAttribute('font-family', "'Manrope', sans-serif"); txt.setAttribute('font-size', '12'); txt.setAttribute('font-weight', '800');
    txt.textContent = t.id;
    g.appendChild(txt);
    tablesLayer.appendChild(g);
  });

  document.getElementById('open-seating-btn').addEventListener('click', () => { seatingModal.hidden = false; });
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', () => { seatingModal.hidden = true; }));

  /* ------------------------------------------------------------------------
     10. RSVP & HOLOGRAPHIC 3D VIP PASS
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.rsvp-pills').forEach((grp) => {
    grp.querySelectorAll('.r-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        grp.querySelectorAll('.r-pill').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (grp.dataset.radio === 'attendance') {
          selectedAttendance = btn.dataset.val;
          document.getElementById('diet-group').style.display = selectedAttendance === 'yes' ? 'flex' : 'none';
        } else {
          selectedDiet = btn.dataset.val;
        }
      });
    });
  });

  function buildQR(seed) {
    const n = 13, s = 7, p = 5, tot = n * s + p * 2;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    let rects = '';
    const finder = (r, c) => (r < 4 && c < 4) || (r < 4 && c >= n - 4) || (r >= n - 4 && c < 4);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        let on = false;
        if (finder(r, c)) {
          const lr = r < 4 ? r : r - (n - 4), lc = c < 4 ? c : c - (n - 4);
          on = lr === 0 || lr === 3 || lc === 0 || lc === 3 || (lr >= 1 && lr <= 2 && lc >= 1 && lc <= 2);
        } else {
          on = Math.abs(h ^ (r * 31 + c * 17)) % 5 < 2;
        }
        if (on) rects += `<rect x="${p + c * s}" y="${p + r * s}" width="${s - 0.6}" height="${s - 0.6}" rx="1.4" fill="#0C1A15"/>`;
      }
    }
    return `<svg width="${tot}" height="${tot}" viewBox="0 0 ${tot} ${tot}" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
  }

  const rsvpForm = document.getElementById('rsvp-form');
  const formError = document.getElementById('form-error');
  const walletWrap = document.getElementById('wallet-pass-wrap');
  const declineWrap = document.getElementById('decline-wrap');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const comp = document.getElementById('f-company').value.trim();
    if (!name) {
      formError.textContent = I18N[currentLang]['f.err'];
      formError.hidden = false;
      nameInput.focus();
      return;
    }
    formError.hidden = true;
    heroGuestEl.textContent = name;
    rsvpForm.hidden = true;
    if (selectedAttendance === 'no') { declineWrap.hidden = false; return; }

    const num = (Math.abs(name.split('').reduce((a, ch) => a + ch.charCodeAt(0) * 19, 1024)) % 8999) + 1000;
    const code = `AV10-${reservedTable}${reservedSeat}-${num}`;
    document.getElementById('p-name').textContent = name;
    document.getElementById('p-company').textContent = comp;
    document.getElementById('p-table').textContent = `№ ${reservedTable}`;
    document.getElementById('p-seat').textContent = `№ ${reservedSeat}`;
    document.getElementById('p-code').textContent = code;
    document.getElementById('p-qr').innerHTML = buildQR(code + name + selectedDiet);
    walletWrap.hidden = false;
  });

  const walletPass = document.getElementById('wallet-pass');
  walletPass.addEventListener('mousemove', (e) => {
    const r = walletPass.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    walletPass.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  });
  walletPass.addEventListener('mouseleave', () => { walletPass.style.transform = ''; });

  document.getElementById('print-pass-btn').addEventListener('click', () => window.print());
  const reopen = () => { walletWrap.hidden = true; declineWrap.hidden = true; rsvpForm.hidden = false; };
  document.getElementById('edit-rsvp-btn').addEventListener('click', reopen);
  document.getElementById('reopen-rsvp-btn').addEventListener('click', reopen);
  /* ------------------------------------------------------------------------
     10. MOTION ENGINE — скролл-скраб «как в референсе»
         · большие строки всплывают из-под маски пословно
         · липкий hero-занавес · манифест на тёмном · круговое раскрытие даты
         · инерционный (lerp) скролл только для анимаций, сам скролл нативный
     ------------------------------------------------------------------------ */
  (function motionEngine() {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add(reduce ? 'motion-reduced' : 'motion-on');

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const stagger = (p, i, n, k) => clamp(p * (1 + (n - 1) * k) - i * k);
    // на телефонах — без инерции (нативный скролл и так плавный) и без лишней графики
    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth < 760;
    if (touch) root.classList.add('is-touch');
    // кэш позиций: считаем геометрию один раз, а не на каждом кадре
    const geo = new Map();
    const docTop = (el) => { const r = el.getBoundingClientRect(); return { t: r.top + window.scrollY, h: r.height }; };
    function measure() {
      geo.clear();
      [...splitEls, constellation, story, dateSec, ...driftLines, ...stGroups].forEach((el) => { if (el) geo.set(el, docTop(el)); });
      titles.forEach(({ el }) => geo.set(el, { t: rawTop(el), h: el.offsetHeight }));
      if (hero) geo.set(hero, { t: 0, h: hero.offsetHeight });
      if (typeof sections !== 'undefined') sections.forEach(({ el }) => geo.set(el, { t: rawTop(el), h: el.offsetHeight }));
    }
    const G = (el, sy) => { const g = geo.get(el) || docTop(el); return { top: g.t - sy, h: g.h }; };

    const hero = document.querySelector('[data-hero]');
    const heroTen = document.getElementById('hero-ten');
    const heroBar = document.getElementById('hero-bar');
    const heroShade = document.getElementById('hero-shade');
    const runway = document.querySelector('.hero-runway');
    let hxtEls = null;
    window.__hxtBind = (els) => { hxtEls = els; dirty = true; kick(); };
    const heroMorph = document.getElementById('morph-stage');
    const girih = document.getElementById('hero-girih');
    const story = document.getElementById('s-story');
    const storyEmblem = document.getElementById('story-emblem');
    const storyGlow = document.getElementById('story-glow');
    // по копии узора и свечения на каждую фразу манифеста
    const stGroups = Array.from(document.querySelectorAll('.st-group'));
    const stEmblems = [], stGlows = [];
    if (storyEmblem && storyGlow) {
      stGroups.forEach(() => {
        const e = storyEmblem.cloneNode(true); e.removeAttribute('id'); e.classList.add('st-emblem'); e.style.opacity = '0';
        const g = storyGlow.cloneNode(true); g.removeAttribute('id'); g.classList.add('st-glow'); g.style.opacity = '0';
        storyEmblem.parentNode.appendChild(g); storyEmblem.parentNode.appendChild(e);
        stEmblems.push(e); stGlows.push(g);
      });
      storyEmblem.style.display = 'none'; storyGlow.style.display = 'none';
    }
    // фразы не «едут» вместе со страницей — живут в липкой сцене, группы становятся таймлайном
    const stTexts = [];
    if (!reduce && story) {
      const pin = story.querySelector('.story__pin');
      const stage = document.createElement('div'); stage.className = 'st-stage';
      stGroups.forEach((g) => { const t = g.querySelector('.st-text'); if (t) { stage.appendChild(t); stTexts.push(t); } });
      pin.appendChild(stage); pin.removeAttribute('aria-hidden');
      story.classList.add('st-staged');
    }
    const easeIn = (t) => t * t * t;
    const easeOutBack = (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
    const sections = [
      { el: document.querySelector('#s-evening > .container'), type: 'lift' },
      { el: document.querySelector('#s-map .map-stage-full'), type: 'card' },
      { el: document.querySelector('#s-rsvp .rsvp-scene__inner'), type: 'tilt' }
    ].filter((x) => x.el);
    const rawTop = (el) => { let t = 0, n = el; while (n) { t += n.offsetTop; n = n.offsetParent; } return t; };
    const dateSec = document.getElementById('s-date');
    const drFill = document.getElementById('dr-fill');
    let drScale = 10;   // круг маленький (256px) и масштабируется — мягкий край и почти ноль видеопамяти
    const drContent = document.getElementById('dr-content');
    const drDigits = Array.from(document.querySelectorAll('.dr-d'));
    const drLine = document.querySelector('.dr-line');
    const drRest = Array.from(document.querySelectorAll('.dr__kicker, .dr__meta, .dr__cd, .dr__guest'));
    const constellation = document.getElementById('company-constellation');
    const driftLines = Array.from(document.querySelectorAll('[data-drift]'));

    let splitEls = [];
    let titles = [];

    /* --- пословная разбивка с маской (поддерживает <em> и <br>) --- */
    /* --- побуквенная разбивка: слово не рвётся (nowrap), буквы без масок — ничего не обрезается --- */
    function splitChars(el) {
      if (!el._src) el._src = el.innerHTML;
      const lines = el.innerHTML.split(/<br\s*\/?>/i);
      let inEm = false, wi = 0;
      el.innerHTML = lines.map((line, li) => {
        const tokens = line.replace(/<\/?span[^>]*>/gi, '').trim().split(/\s+/).filter(Boolean);
        return tokens.map((tok) => {
          const w = wi++;
          const opens = /<em>/i.test(tok), closes = /<\/em>/i.test(tok);
          const clean = tok.replace(/<\/?em>/gi, '');
          const acc = inEm || opens;
          if (opens && !closes) inEm = true;
          if (closes) inEm = false;
          return `<span class="wd">${Array.from(clean).map((c) => `<span class="ch${acc ? ' acc' : ''}" data-l="${li}" data-w="${w}">${c}</span>`).join('')}</span>`;
        }).join(' ');
      }).join('<br />');
      el._chars = Array.from(el.querySelectorAll('.ch'));
      el._chars.forEach((c, i) => { c._l = +c.dataset.l; c._w = +c.dataset.w; c._r = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1; });
      el._words = wi; el._lines = lines.length;
    }

    function refresh() {
      splitEls = Array.from(document.querySelectorAll('[data-split]'));
      splitEls.forEach(splitChars);
      titles = Array.from(document.querySelectorAll('.big-title')).map((t) => { splitChars(t); return { el: t, chars: t._chars }; });
      mirrorGuest();
      measure();
      dirty = true;
      kick();
    }

    /* --- имя гостя дублируется в блок даты --- */
    function mirrorGuest() {
      const name = heroGuestEl.textContent;
      document.querySelectorAll('.js-guest').forEach((n) => { n.textContent = name; });
    }
    new MutationObserver(mirrorGuest).observe(heroGuestEl, { childList: true, characterData: true, subtree: true });

    /* --- большой посекундный обратный отсчёт --- */
    const cdCells = {};
    document.querySelectorAll('[data-cd]').forEach((c) => { cdCells[c.dataset.cd] = c; });
    function tickBig() {
      const diff = Math.max(0, targetTs - Date.now());
      const v = {
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60)
      };
      Object.keys(v).forEach((k) => { if (cdCells[k]) cdCells[k].textContent = String(v[k]).padStart(2, '0'); });
    }
    tickBig();
    setInterval(tickBig, 1000);

    /* --- липкий hero: прилипает, когда его низ доходит до низа экрана --- */
    function layout() {
      if (hero) hero.style.top = `${Math.min(0, window.innerHeight - hero.offsetHeight)}px`;
      if (drFill) { drScale = Math.ceil(Math.hypot(window.innerWidth / 2, window.innerHeight * 1.12) * 2.06) / 256; drFill.style.setProperty('--dr-d', '256px'); }
      measure();
      dirty = true;
      kick();
    }
    let running = false;
    function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', kick, { passive: true });

    let sy = window.scrollY;
    let lastY = -1;
    let dirty = true;

    // пишем стиль, только если значение изменилось — меньше пересчётов на кадр
    const last = new WeakMap();
    function put(el, prop, v) {
      let m = last.get(el); if (!m) { m = {}; last.set(el, m); }
      if (m[prop] === v) return; m[prop] = v; el.style[prop] = v;
    }
    function frame() {
      const y = window.scrollY;
      const delta = y - sy;
      sy = reduce || touch || Math.abs(delta) < 0.4 ? y : sy + delta * 0.14;
      const off = 0;
      if (!dirty && y === lastY && sy === y) { running = false; return; }
      lastY = y;
      dirty = false;

      const vh = window.innerHeight;
      const vw = window.innerWidth;
      if (reduce) { running = false; return; }

      /* HERO — «10» наезжает на зрителя, низ уходит, сверху опускается тень */
      if (hero && sy < hero.offsetHeight * 1.6 + (runway ? runway.offsetHeight : 0)) {
        const hp = clamp(sy / vh);
        if (heroTen) {
          put(heroTen, 'transform', `translate3d(0, ${(-hp * 4).toFixed(2)}vh, 0) scale(${(1 + hp * 0.42).toFixed(4)})`);
          put(heroTen, 'opacity', (1 - hp * 0.95).toFixed(3));
        }
        if (heroMorph) put(heroMorph, 'transform', `translate3d(0, ${(-hp * 90).toFixed(1)}px, 0)`);
        if (heroBar) {
          put(heroBar, 'transform', `translate3d(0, ${(hp * 70).toFixed(1)}px, 0)`);
          put(heroBar, 'opacity', clamp(1 - hp * 1.7).toFixed(3));
        }
        const runH = runway ? runway.offsetHeight : 0;
        const hp2 = clamp((sy - runH) / vh);                       // «занавес» — только после взлётной полосы
        if (heroShade) put(heroShade, 'opacity', (Math.pow(hp2, 1.6) * 0.9).toFixed(3));
        /* обложка-хронометр: сначала читается, потом тексты уходят по очереди */
        if (hxtEls) {
          const p = runH ? clamp(sy / runH) : clamp(sy / vh);
          const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
          const qTop = sm(0.26, 0.5, p), qDial = sm(0.34, 0.66, p), qSt = sm(0.44, 0.8, p), qDate = sm(0.74, 1, p), qRing = sm(0.42, 1, p);   // дата уходит последней
          put(hxtEls.brand, 'transform', `translate3d(0, ${(-qTop * 70).toFixed(1)}px, 0)`); put(hxtEls.brand, 'opacity', (1 - qTop).toFixed(3));
          put(hxtEls.meta, 'transform', `translate3d(${(qDate * 60).toFixed(1)}px, 0, 0)`); put(hxtEls.meta, 'opacity', (1 - qDate).toFixed(3));
          put(hxtEls.rule, 'transform', `scaleY(${(1 - qDate).toFixed(3)})`);
          hxtEls.date.forEach((c, i, a) => { const e = easeIn(clamp(qDate * 1.5 - i * 0.1)); put(c, 'transform', e ? `translate3d(0, ${(-e * 120).toFixed(1)}%, 0) rotate(${(e * (i % 2 ? 14 : -14)).toFixed(1)}deg)` : 'none'); put(c, 'opacity', (1 - e).toFixed(3)); });
          hxtEls.cells.forEach((c, i) => { const e = easeIn(clamp(qDial * 1.45 - i * 0.15)); put(c, 'transform', e ? `translate3d(0, ${(-e * 90).toFixed(1)}px, 0) scale(${(1 - e * 0.12).toFixed(3)})` : 'none'); put(c, 'opacity', (1 - e).toFixed(3)); });
          const L = hxtEls.st.length;
          hxtEls.st.forEach((c, i) => { const e = easeIn(clamp(qSt * (1 + L * 0.035) - i * 0.035)); put(c, 'transform', e ? `translate3d(0, ${(-e * 140).toFixed(1)}%, 0) rotate(${((c._r - 0.5) * e * 40).toFixed(1)}deg)` : 'none'); put(c, 'opacity', (1 - e).toFixed(3)); });
          put(hxtEls.stage, 'transform', `scale(${(1 + qRing * 0.35).toFixed(4)})`); put(hxtEls.stage, 'opacity', (1 - qRing * 0.6).toFixed(3));
          if (hxtEls.lang) put(hxtEls.lang, 'opacity', (1 - sm(0.05, 0.3, p)).toFixed(3));
        }
        if (girih && !touch) put(girih, 'transform', `translate(-50%, -50%) rotate(${(sy * 0.08).toFixed(2)}deg) scale(${(1 + hp * 0.5).toFixed(3)})`);
      }

      /* МАНИФЕСТ — у каждой фразы свой характер входа и ухода; текст не скроллится, а играет */
      stTexts.forEach((el, gi) => {
        const { top, h } = G(stGroups[gi], sy);
        const x = -((top + h / 2 - vh / 2) / h);           // −1 … 0 (центр) … 1
        const enter = clamp((x + 0.62) / 0.5);
        const exit = clamp((x - 0.12) / 0.45);
        if (enter <= 0 || exit >= 1) { put(el, 'visibility', 'hidden'); return; }
        put(el, 'visibility', 'visible');
        const chars = el._chars, n = chars.length, mid = (n - 1) / 2;
        const v = gi % 4;
        let wrap = `scale(${(1 + clamp(x + 0.12, -1, 0.3) * 0.06).toFixed(4)})`, wrapO = 1;
        chars.forEach((c, i) => {
          let t = 'none', o = 1;
          if (v === 0) {               // из камеры: буквы летят на место от центра, огромные
            const d = Math.abs(i - mid) / Math.max(1, n / 2);
            const e = easeOut(clamp(enter * 1.7 - d * 0.7));
            const q = easeIn(stagger(exit, i, n, 0.05));
            if (q > 0) { t = `translate3d(0, ${(-q * 160).toFixed(1)}%, 0) rotate(${((c._r - 0.5) * q * 70).toFixed(1)}deg) scale(${(1 - q * 0.5).toFixed(3)})`; o = 1 - q; }
            else if (e < 0.999) { t = `translate3d(${((i - mid) * (1 - e) * 55).toFixed(1)}%, 0, 0) scale(${(1 + (1 - e) * 2.6).toFixed(3)})`; o = e; }
          } else if (v === 1) {        // строки въезжают с разных сторон, со скосом
            const dir = c._l % 2 ? 1 : -1;
            const e = easeOut(stagger(clamp(enter * 1.15 - c._l * 0.12), i, n, 0.012));
            const q = easeIn(clamp(exit * 1.25 - c._l * 0.1));
            if (q > 0) { t = `translate3d(${(-dir * q * 60).toFixed(2)}vw, 0, 0) skewX(${(dir * q * 18).toFixed(1)}deg)`; o = 1 - q; }
            else if (e < 0.999) { t = `translate3d(${(dir * (1 - e) * 60).toFixed(2)}vw, 0, 0) skewX(${(-dir * (1 - e) * 24).toFixed(1)}deg)`; o = clamp(e * 1.4); }
          } else if (v === 2) {        // волна переворотов, уход — падение под тяжестью
            const e = easeOut(stagger(enter, i, n, 0.06));
            const q = easeIn(clamp(exit * 1.6 - c._r * 0.6));
            if (q > 0) { t = `translate3d(0, ${(q * 220).toFixed(1)}%, 0) rotate(${((c._r - 0.5) * q * 60).toFixed(1)}deg)`; o = 1 - q; }
            else if (e < 0.999) { t = `perspective(600px) translate3d(0, ${((1 - e) * 45).toFixed(1)}%, 0) rotateX(${(-(1 - e) * 105).toFixed(1)}deg)`; o = clamp(e * 1.6); }
          } else {                     // по словам, «спасибо» — вспышкой; уход — наезд сквозь экран
            if (c.classList.contains('acc')) {
              const ea = clamp(stagger(clamp((enter - 0.5) / 0.5), i % 8, 8, 0.12));
              const e = easeOutBack(ea);
              if (ea < 0.999) { t = `translate3d(0, ${((1 - ea) * 60).toFixed(1)}%, 0) scale(${(0.15 + e * 0.85).toFixed(3)})`; o = clamp(ea * 2); }
            } else {
              const e = easeOut(stagger(enter, c._w, el._words, 0.32));
              if (e < 0.999) { t = `translate3d(0, ${((1 - e) * 70).toFixed(1)}%, 0) scale(${(0.86 + e * 0.14).toFixed(3)})`; o = e; }
            }
          }
          put(c, 'transform', t);
          put(c, 'opacity', o.toFixed(3));
        });
        if (v === 3 && exit > 0) { const q = easeIn(exit); wrap = `scale(${(1 + q * 2.4).toFixed(3)})`; wrapO = 1 - q; }
        put(el, 'transform', wrap);
        put(el, 'opacity', wrapO.toFixed(3));
      });

      /* Узор за каждой фразой: появляется маленьким, растёт «на зрителя» и растворяется */
      if (story && storyEmblem && stEmblems.length) {
        stGroups.forEach((grp, i) => {
          const { top, h } = G(grp, sy);
          const p = clamp((vh - top) / (h + vh));               // 0 — фраза внизу, 1 — ушла вверх
          const e = stEmblems[i], gl = stGlows[i];
          if (p <= 0 || p >= 1) { put(e, 'opacity', '0'); put(gl, 'opacity', '0'); return; }
          const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
          const vis = sm(0.12, 0.32, p) * (1 - sm(0.56, 0.86, p));
          const sc = 0.5 + Math.pow(p, 1.7) * 4.2;
          put(e, 'transform', `rotate(${(p * 70 + i * 22).toFixed(2)}deg) scale(${sc.toFixed(3)})`);
          put(e, 'opacity', (vis * 0.8).toFixed(3));
          put(gl, 'transform', `scale(${(0.6 + p * 1.6).toFixed(3)})`);
          put(gl, 'opacity', (vis * 0.9).toFixed(3));
        });
      }

      /* SAVE THE DATE — круг вырастает из-под экрана, «27» поднимается */
      let fillC = 0;
      if (dateSec && drFill) {
        const { top, h } = G(dateSec, sy);
        const dp = clamp(-top / Math.max(1, h - vh));
        const pre = clamp((vh - top) / vh); // круг начинает расти ещё до прилипания
        fillC = easeInOut(clamp((pre * 0.35 + dp) / 0.55));
        put(drFill, 'transform', `translate(-50%, -50%) scale(${(fillC * drScale).toFixed(4)})`);

        const eDay = clamp((dp - 0.22) / 0.26);
        drDigits.forEach((d, i) => {
          const e = easeOut(stagger(eDay, i, drDigits.length, 0.35));
          put(d, 'transform', `translate3d(0, ${((1 - e) * 112).toFixed(1)}%, 0) rotate(${((1 - e) * 4).toFixed(2)}deg)`);
        });
        if (drLine) {
          const e2 = easeOut(clamp((dp - 0.34) / 0.22));
          put(drLine, 'transform', `translate3d(0, ${((1 - e2) * 115).toFixed(1)}%, 0)`);
        }
        const e3 = easeOut(clamp((dp - 0.42) / 0.22));
        drRest.forEach((n, i) => {
          const e = easeOut(clamp(e3 * 1.3 - i * 0.1));
          put(n, 'opacity', e.toFixed(3));
          put(n, 'transform', `translate3d(0, ${((1 - e) * 36).toFixed(1)}px, 0)`);
        });
        if (drContent) {
          const out = clamp((dp - 0.86) / 0.14);
          put(drContent, 'transform', `translate3d(0, ${(-out * 6).toFixed(2)}vh, 0) scale(${(1.06 - eDay * 0.06).toFixed(4)})`);
        }
      }

      /* Тёмная тема угловых элементов над тёмными сценами */
      if (story) {
        const st = G(story, sy);
        const dt = dateSec ? G(dateSec, sy) : null;
        const dark = sy < vh * 0.25 || (st.top < 60 && fillC < 0.55 && (dt ? dt.top + dt.h > 60 : true));
        document.body.classList.toggle('ui-dark', dark);
      }

      /* Заголовки секций — у каждого свой вход */
      titles.forEach(({ el, chars }, ti) => {
        const { top, h } = G(el, sy);
        if (top > vh * 1.2 || top + h < -vh * 0.2) return;
        const enter = clamp((vh * 1.0 - top) / (vh * 0.55));
        const n = chars.length, mid = (n - 1) / 2, v = ti % 3;
        chars.forEach((c, i) => {
          let t = 'none', o = 1;
          if (v === 0) {               // перевороты по оси X, как табло
            const e = easeOut(stagger(enter, i, n, 0.05));
            if (e < 0.999) { t = `perspective(500px) rotateX(${(-(1 - e) * 95).toFixed(1)}deg) translate3d(0, ${((1 - e) * 30).toFixed(1)}%, 0)`; o = clamp(e * 1.5); }
          } else if (v === 1) {        // слова сходятся с краёв экрана
            const dir = c._w % 2 ? 1 : -1;
            const e = easeOut(clamp(enter * 1.2 - c._w * 0.08));
            if (e < 0.999) { t = `translate3d(${(dir * (1 - e) * 45).toFixed(2)}vw, 0, 0) skewX(${(-dir * (1 - e) * 20).toFixed(1)}deg)`; o = clamp(e * 1.5); }
          } else {                     // буквы разлетелись — собираются в центр
            const d = Math.abs(i - mid) / Math.max(1, n / 2);
            const e = easeOut(clamp(enter * 1.5 - (1 - d) * 0.5));
            if (e < 0.999) { t = `translate3d(${((i - mid) * (1 - e) * 90).toFixed(1)}%, ${((c._r - 0.5) * (1 - e) * 160).toFixed(1)}%, 0) scale(${(1 + (1 - e) * 1.4).toFixed(3)})`; o = e; }
          }
          put(c, 'transform', t);
          put(c, 'opacity', o.toFixed(3));
        });
      });

      /* Переходы между блоками — разные */
      sections.forEach(({ el, type }) => {
        const { top } = G(el, sy);
        if (top > vh * 1.3 || top < -vh * 1.5) return;
        const e = easeOut(clamp((vh - top) / (vh * 0.9)));
        let t = 'none';
        if (e < 0.999) {
          if (type === 'lift') t = `translate3d(0, ${((1 - e) * 120).toFixed(1)}px, 0) skewY(${((1 - e) * 3.5).toFixed(2)}deg)`;
          else if (type === 'card') t = `perspective(1400px) rotateX(${((1 - e) * 28).toFixed(2)}deg) scale(${(0.8 + e * 0.2).toFixed(4)})`;
          else t = `perspective(1400px) rotateX(${((1 - e) * 16).toFixed(2)}deg) translate3d(0, ${((1 - e) * 60).toFixed(1)}px, 0)`;
        }
        put(el, 'transform', t);
      });

      /* Созвездие компаний — 3D-наклон «конвейера», выпрямляется при скролле */
      if (constellation) {
        const { top, h } = G(constellation, sy);
        if (top < vh * 1.2 && top + h > -vh * 0.2) {
          const e = easeOut(clamp((vh - top) / (vh * 0.85)));
          put(constellation, 'transform', `perspective(1100px) translate3d(0, ${((1 - e) * 90).toFixed(1)}px, 0) rotateX(${((1 - e) * 42).toFixed(2)}deg) scale(${(0.84 + e * 0.16).toFixed(4)})`);
          put(constellation, 'opacity', (0.15 + e * 0.85).toFixed(3));
        }
      }

      /* Финал: строки съезжаются с краёв */
      driftLines.forEach((ln) => {
        const { top } = G(ln, sy);
        if (top > vh * 1.3 || top < -vh) return;
        const e = easeOut(clamp((vh - top) / (vh * 0.8)));
        const dir = parseFloat(ln.dataset.drift || '1');
        put(ln, 'transform', `translate3d(${(dir * (1 - e) * 24).toFixed(2)}vw, 0, 0)`);
      });

      requestAnimationFrame(frame);
    }

    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    setTimeout(layout, 1500);
    window.__avestoMotionRefresh = refresh;
    refresh();
    layout();
  })();

  /* ------------------------------------------------------------------------
     11. ПЕРВЫЙ ЭКРАН: стеклянный 3D-хронометр (clock3d.js) + крупный отсчёт в его центре
     ------------------------------------------------------------------------ */
  (function heroClock() {
    const stage = document.getElementById('hx-stage');
    const grid = document.querySelector('.hxt-grid');
    if (!stage || !grid) return;
    const pad = (n) => String(n).padStart(2, '0');
    const isMob = () => window.innerWidth <= 760;
    const WORDS = {
      ru: { d: ['день', 'дня', 'дней'], h: ['час', 'часа', 'часов'], m: ['минута', 'минуты', 'минут'], s: ['секунда', 'секунды', 'секунд'] },
      tj: { d: ['рӯз', 'рӯз', 'рӯз'], h: ['соат', 'соат', 'соат'], m: ['дақиқа', 'дақиқа', 'дақиқа'], s: ['сония', 'сония', 'сония'] },
      en: { d: ['day', 'days', 'days'], h: ['hour', 'hours', 'hours'], m: ['minute', 'minutes', 'minutes'], s: ['second', 'seconds', 'seconds'] }
    };
    const plural = (n, f) => { const a = n % 10, b = n % 100; if (b >= 11 && b <= 19) return f[2]; if (a === 1) return f[0]; if (a >= 2 && a <= 4) return f[1]; return f[2]; };
    const q = (k) => grid.querySelector(`[data-hx="${k}"]`);
    const N = { d: q('d'), h: q('h'), m: q('m'), s: q('s') }, Wd = { d: q('dw'), h: q('hw'), m: q('mw'), s: q('sw') };
    const dial = grid.querySelector('.hxt-dial');

    // центр и радиус кольца — как в макете Figma
    function layout() {
      const W = stage.clientWidth, H = stage.clientHeight;
      let cx, cy, R;
      if (isMob()) {
        const top = dial.getBoundingClientRect().top - stage.getBoundingClientRect().top;
        R = Math.min(W * 0.39, H * 0.18);
        cx = W * 0.495; cy = Math.max(R + 96, top - R * 0.62);
      } else {
        R = Math.min(H * 0.445, W * 0.29);
        cx = W * 0.493; cy = H * 0.494;
      }
      window.__hxGeo = { W, H, cx, cy, R };
      window.dispatchEvent(new Event('hxgeo'));
    }

    let lastSec = -1;
    window.__hxTime = { h: 0, m: 0, s: 0, pulse: 0 };
    function frame() {
      const l = Math.max(0, targetTs - Date.now());
      const s = Math.floor(l / 1000) % 60;
      if (s !== lastSec) {
        lastSec = s;
        const v = { d: Math.floor(l / 86400000), h: Math.floor(l / 3600000) % 24, m: Math.floor(l / 60000) % 60, s };
        const w = WORDS[currentLang] || WORDS.ru;
        for (const k of ['d', 'h', 'm', 's']) { N[k].textContent = pad(v[k]); Wd[k].textContent = plural(v[k], w[k]); }
        N.s.classList.remove('is-tick'); void N.s.offsetWidth; N.s.classList.add('is-tick');
        Object.assign(window.__hxTime, { h: v.h, m: v.m, s, pulse: performance.now() });
      }
      requestAnimationFrame(frame);
    }
    window.addEventListener('resize', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    const prevRefresh = window.__avestoMotionRefresh;
    window.__avestoMotionRefresh = () => { if (prevRefresh) prevRefresh(); lastSec = -1; };
    // разбивка на буквы (обложка): «27.12» и «Десять лет созидания.»
    const splitL = (el) => { if (!el) return []; const out = []; const walk = (n) => { for (const ch of Array.from(n.childNodes)) { if (ch.nodeType === 3) { const frag = document.createDocumentFragment(); for (const c of ch.textContent) { if (c === ' ') { frag.appendChild(document.createTextNode(' ')); continue; } const sp = document.createElement('span'); sp.className = 'hl'; sp.textContent = c; frag.appendChild(sp); out.push(sp); } n.replaceChild(frag, ch); } else if (ch.nodeType === 1 && !ch.classList.contains('hl')) walk(ch); } }; walk(el); return out; };
    const bind = () => {
      const st = splitL(grid.querySelector('.hxt-statement'));
      st.forEach((c, i) => { c._r = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1; c.style.setProperty('--i', i); });
      const date = splitL(grid.querySelector('.hxt-date__num'));
      date.forEach((c, i) => c.style.setProperty('--i', i));
      if (window.__hxtBind) window.__hxtBind({ brand: grid.querySelector('.hxt-brand'), meta: grid.querySelector('.hxt-date__meta'), rule: grid.querySelector('.hxt-date__rule'), date, cells: Array.from(grid.querySelectorAll('.hxt-cell')), st, stage, lang: document.querySelector('.corner-lang') });
    };
    const langEl = document.querySelector('.corner-lang'); if (langEl) grid.appendChild(langEl);
    bind();
    requestAnimationFrame(() => document.documentElement.classList.add('hxt-in'));
    const prevR2 = window.__avestoMotionRefresh;
    window.__avestoMotionRefresh = () => { if (prevR2) prevR2(); bind(); };
    const atHero = () => document.body.classList.toggle('at-hero', window.scrollY < window.innerHeight * 0.6);
    window.addEventListener('scroll', atHero, { passive: true }); atHero();
    frame();
    layout();
  })();
})();
