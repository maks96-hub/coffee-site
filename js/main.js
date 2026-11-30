(function () {
  'use strict';

  /* ---------- Translations (RO is the default text in the HTML) ---------- */
  var RU = {
    'nav.locations': 'Адреса',
    'nav.menu': 'Меню',
    'nav.new': 'Новинки',
    'nav.about': 'О нас',
    'hero.eyebrow': 'Открыто 24/7 · Кишинёв',
    'hero.title1': 'Хороший кофе.',
    'hero.title2': 'Всегда.',
    'hero.lead': 'Круглосуточный Drive Thru, терраса и кофейня. Заказываешь прямо из машины — уезжаешь с горячим кофе и улыбкой.',
    'hero.cta1': 'Смотреть меню',
    'hero.cta2': 'Как нас найти',
    'hero.f1': 'локации',
    'hero.f2': 'drive thru',
    'hero.f3': 'подписчиков в Instagram',
    'loc.kicker': 'Где нас найти',
    'loc.title': 'Три адреса. Один и тот же кофе.',
    'loc.h247': 'Круглосуточно, каждый день',
    'loc.hcafe': 'Пн–Пт, 7:00–19:00',
    'loc.cafe': 'Кофейня',
    'loc.terrace': 'Терраса',
    'loc.route': 'Маршрут на карте →',
    'menu.kicker': 'Меню',
    'menu.title': 'Что пьём сегодня?',
    'menu.sub': 'Цены в леях. Где две цены — маленький / большой стакан.',
    'menu.t1': 'Кофе',
    'menu.t2': 'Авторские',
    'menu.t3': 'Холодные напитки',
    'menu.t4': 'Выпечка и десерты',
    'menu.tea': 'Чай',
    'menu.zen': 'с семенами базилика',
    'menu.ask': 'уточняйте',
    'menu.cr1': 'Круассан с фисташкой',
    'menu.cr2': 'Круассан с шоколадом',
    'menu.cr3': 'Круассан с ванилью',
    'menu.d1': 'Эклеры и пончики',
    'menu.d2': 'Чизкейки',
    'menu.d3': 'Десерты без сахара и глютена',
    'new.kicker': 'Новое в меню',
    'new.title': 'Попробуй новинки 🔥',
    'new.ig': 'Больше в Instagram',
    'new.c1t': 'Без сахара, без глютена',
    'new.c1p': 'Полезные десерты — идеально к твоему кофе.',
    'new.c2p': 'Лосось и сливочный сыр на цельнозерновом хлебе.',
    'new.c3p': 'Ананас, персик, клубника — с лопающимися шариками.',
    'new.c4p': 'Свежий вкус, летний вайб. Манго, малина, лайм и мята.',
    'new.c5p': 'Освежает с экзотическим твистом — с семенами базилика.',
    'new.c6t': 'Чизкейки и тирамису',
    'new.c6p': 'Клубника, крем-брюле, какао — выбери свой любимый.',
    'new.c7p': 'Тёплый завтрак — готов за пару секунд.',
    'new.c8t': 'Эклеры',
    'new.c8p': 'Начни неделю с энергии и чего-то сладкого.',
    'about.kicker': 'О нас',
    'about.title': 'Кофе для тех, кто в движении',
    'about.p1': 'Grand Coffee Place начался с простой идеи: хороший кофе должен быть под рукой всегда — рано утром по дороге в офис или в 3 часа ночи после долгой дороги.',
    'about.p2': 'Подъезжаешь к окну Drive Thru, заказываешь и уезжаешь через пару минут. Или остаёшься на террасе среди елей и фонарей, с десертом в придачу.',
    'about.k1': 'Drive Thru 24/7',
    'about.k2': 'Зелёная терраса',
    'about.k3': 'Свежая выпечка',
    'about.k4': 'Espresso Grand Aroma',
    'cta.title': 'В дороге? Заезжай на кофе.',
    'cta.b1': 'Ближайший адрес',
    'foot.loc': 'Адреса',
    'foot.weekdays': 'Пн–Пт 7–19',
    'foot.follow': 'Мы в соцсетях'
  };

  var nodes = document.querySelectorAll('[data-i18n]');
  var RO = {};
  nodes.forEach(function (el) { RO[el.getAttribute('data-i18n')] = el.textContent; });

  function setLang(lang) {
    var dict = lang === 'ru' ? RU : RO;
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem('gcp-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem('gcp-lang'); } catch (e) {}
  if (saved === 'ru') setLang('ru');

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Menu tabs ---------- */
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var name = tab.getAttribute('data-tab');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      document.querySelectorAll('.panel').forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-panel') === name);
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.section__head, .loc, .card, .menu-list, .about__media, .about__text, .menu-photo');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
