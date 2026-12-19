document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;

  const savedTheme = localStorage.getItem('scastu_theme') || 'dark';
  const savedAccent = localStorage.getItem('scastu_accent') || 'purple';
  const savedLang = localStorage.getItem('scastu_lang') || 'uk';

  root.dataset.theme = savedTheme;
  root.dataset.accent = savedAccent;

  const mediaMap = {
    purple: {
      bike: 'assets/bike.png',
      otter: 'assets/purpleotter.png',
      ram: 'assets/purpleRAM.png'
    },
    blue: {
      bike: 'assets/bikeblue.png',
      otter: 'assets/blueotter.png',
      ram: 'assets/blueRAM.png'
    },
    sky: {
      bike: 'assets/bikeLightBlue.png',
      otter: 'assets/lightblueotter.png',
      ram: 'assets/lightblueRAM.png'
    },
    turquoise: {
      bike: 'assets/biketurquoise.png',
      otter: 'assets/turquoiseotter.png',
      ram: 'assets/turquoiseRAM.png'
    },
    pink: {
      bike: 'assets/bikePink.png',
      otter: 'assets/PinkOtter.png',
      ram: 'assets/pinkRAM.png'
    }
  };

  function setImageWithFallback(img, primarySrc, extraFallbacks = [], animate = false) {
    if (!img || !primarySrc) return;

    const dotIdx = primarySrc.lastIndexOf('.');
    const baseNoExt = dotIdx > -1 ? primarySrc.slice(0, dotIdx) : primarySrc;
    const fileNameOnly = primarySrc.split('/').pop();

    const candidates = [
      primarySrc,
      `${baseNoExt}.jpg`,
      `${baseNoExt}.webp`,
      fileNameOnly,
      `.vscode/${primarySrc}`,
      ...extraFallbacks
    ].filter((v, i, arr) => v && arr.indexOf(v) === i);

    const applySrc = () => {
      let attempt = 0;
      img.onerror = () => {
        attempt += 1;
        if (attempt < candidates.length) {
          img.src = candidates[attempt];
        } else {
          img.onerror = null;
        }
      };
      img.src = candidates[0];
    };

    if (animate) {
      img.classList.add('media-switching');
      setTimeout(() => {
        applySrc();
        img.classList.remove('media-switching');
      }, 120);
    } else {
      applySrc();
    }
  }

  function updateAccentMedia(accent, animate = false) {
    const set = mediaMap[accent] || mediaMap.purple;

    const bikeImg = document.querySelector('.hero__bike');
    const otterImg = document.querySelector('.bg-otter img');
    const ramImg = document.querySelector('.blueprint-visual img');

    setImageWithFallback(bikeImg, set.bike, [mediaMap.purple.bike], animate);
    setImageWithFallback(otterImg, set.otter, [mediaMap.purple.otter], false);
    setImageWithFallback(ramImg, set.ram, [mediaMap.purple.ram, mediaMap.purple.bike], animate);
  }

  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem('scastu_theme', nextTheme);
  });

  const colorBtn = document.getElementById('colorPickerBtn');
  const colorMenu = document.getElementById('colorMenu');
  const swatches = document.querySelectorAll('.color-swatch');

  function setAccent(accent, animate = false) {
    const validAccent = mediaMap[accent] ? accent : 'purple';
    root.dataset.accent = validAccent;
    localStorage.setItem('scastu_accent', validAccent);
    swatches.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.color === validAccent);
    });
    updateAccentMedia(validAccent, animate);
  }

  setAccent(savedAccent, false);

  colorBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = colorMenu?.classList.toggle('is-open');
    colorBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      setAccent(btn.dataset.color, true);
      colorMenu?.classList.remove('is-open');
      colorBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (colorMenu && !colorMenu.contains(e.target) && e.target !== colorBtn) {
      colorMenu.classList.remove('is-open');
      colorBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && colorMenu?.classList.contains('is-open')) {
      colorMenu.classList.remove('is-open');
      colorBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  const translations = {
    uk: {
      rail_text: 'DESIGNED FOR ENDURO',
      nav_model: 'Модель',
      nav_specs: 'Особливості',
      nav_support: 'Підтримати',
      hero_subtitle: 'Створений<br />для більшого.',
      cta_more: 'Дізнатися більше',
      spec1_val: '250 см³',
      spec1_lbl: 'Одноциліндровий<br />двигун',
      spec2_val: '250 мм',
      spec2_lbl: 'Хід підвіски',
      spec3_val: '750 мм',
      spec3_lbl: 'Висота сидіння',
      about_title: 'SCASTU —<br />більше, ніж мотоцикл.',
      about_desc: 'Новий ендуро для тих, хто шукає свободу,<br />виклик і дорогу вперед.',
      f1t: 'Компактна конструкція',
      f1d: 'Сідло 750 мм та вузький профіль для впевненої опори ногами.',
      f2t: 'Високий кліренс',
      f2d: '270 мм під захистом для складних маршрутів та бездоріжжя.',
      f3t: 'Довгий хід підвіски',
      f3d: '250 мм ходу без заниження геометрії та втрати прохідності.',
      f4t: 'Нижній бак',
      f4d: 'U-подібний бак навколо амортизатора.',
      f5t: 'Прямий впуск Downdraft',
      f5d: 'Прямий впуск з захистом від пилу, бруду та вологи.',
      f6t: 'Змінна довжина впуску',
      f6d: 'Рухомий розтруб підлаштовує тягу під низькі та високі оберти.',
      card1t: 'Стати ментором',
      card1d: 'Діліться досвідом і допомагайте розвивати проєкт.',
      card2t: 'Стати інвестором',
      card2d: 'Підтримайте інженерну ідею та її наступний етап.',
      card3t: 'Фінансова підтримка',
      card3d: 'Будь-яка сума допоможе наблизити проєкт до реалізації.',
      details: 'Детальніше',
      donate: 'Підтримати',
      contact: 'Також ви можете знайти нас тут:',
      telegram: 'Telegram',
      email: 'Email'
    },
    en: {
      rail_text: 'DESIGNED FOR ENDURO',
      nav_model: 'Model',
      nav_specs: 'Features',
      nav_support: 'Support',
      hero_subtitle: 'Built<br />for more.',
      cta_more: 'Learn more',
      spec1_val: '250 cc',
      spec1_lbl: 'Single-cylinder<br />engine',
      spec2_val: '250 mm',
      spec2_lbl: 'Suspension travel',
      spec3_val: '750 mm',
      spec3_lbl: 'Seat height',
      about_title: 'SCASTU —<br />more than a motorcycle.',
      about_desc: 'A new enduro for those who seek freedom,<br />challenge, and the road ahead.',
      f1t: 'Compact architecture',
      f1d: '750 mm seat height and a slim profile for confident footing.',
      f2t: 'High ground clearance',
      f2d: '270 mm with underbody protection for demanding routes and off-road terrain.',
      f3t: 'Long-travel suspension',
      f3d: '250 mm of travel without lowering the geometry or sacrificing ground clearance.',
      f4t: 'Low-mounted fuel tank',
      f4d: 'A U-shaped tank positioned around the shock absorber.',
      f5t: 'Direct Downdraft intake',
      f5d: 'A direct intake with protection against dust, dirt, and moisture.',
      f6t: 'Variable intake length',
      f6d: 'A movable velocity stack adapts power delivery to low and high rpm.',
      card1t: 'Become a mentor',
      card1d: 'Share your experience and help move the project forward.',
      card2t: 'Become an investor',
      card2d: 'Support the engineering idea and its next development stage.',
      card3t: 'Financial support',
      card3d: 'Every contribution helps bring the project closer to reality.',
      details: 'Learn more',
      donate: 'Support',
      contact: 'You can also reach us here:',
      telegram: 'Telegram',
      email: 'Email'
    }
  };

  const langButtons = document.querySelectorAll('.lang-btn');

  function setLanguage(lang) {
    const dict = translations[lang] || translations.uk;
    root.lang = lang;
    localStorage.setItem('scastu_lang', lang);

    const pageTitle = lang === 'en' ? document.body.dataset.titleEn : document.body.dataset.titleUk;
    document.title = pageTitle
      ? `${pageTitle} — SCASTU`
      : lang === 'en'
        ? 'SCASTU 250 VX — Built for more'
        : 'SCASTU 250 VX — Створений для більшого';

    const bodyMap = {
      kicker: lang === 'en' ? document.body.dataset.kickerEn : document.body.dataset.kickerUk,
      heading: lang === 'en' ? document.body.dataset.headingEn : document.body.dataset.headingUk,
      lead: lang === 'en' ? document.body.dataset.leadEn : document.body.dataset.leadUk
    };

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-t]').forEach((el) => {
      const key = el.dataset.t;
      const val = bodyMap[key] || dict[key];
      if (val) el.textContent = val;
    });

    document.querySelectorAll('.nav__link[data-uk]').forEach((el) => {
      el.textContent = el.dataset[lang];
    });

    langButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  setLanguage(savedLang);
});
