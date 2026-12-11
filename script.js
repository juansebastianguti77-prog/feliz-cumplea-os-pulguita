(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector('.reading-progress span');
  const storyLinks = [...document.querySelectorAll('.nav-links a')];
  const updateStoryChrome = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    const current = [...document.querySelectorAll('main section[id]')]
      .filter(section => section.getBoundingClientRect().top <= window.innerHeight * 0.42)
      .pop();
    storyLinks.forEach(link => {
      if (link.hash === `#${current?.id}`) link.classList.add('active');
      else link.classList.remove('active');
    });
  };
  window.addEventListener('scroll', updateStoryChrome, { passive: true });
  window.addEventListener('resize', updateStoryChrome);
  updateStoryChrome();

  // Pétalos tenues que atraviesan la página sin bloquear clics ni navegación.
  if (!reducedMotion) {
    const petalField = document.querySelector('.ambient-petals');
    const petalColors = ['petal-pink', 'petal-lilac', 'petal-gold'];
    for (let i = 0; i < 12; i += 1) {
      const petal = document.createElement('span');
      petal.className = `ambient-petal ${petalColors[i % petalColors.length]}`;
      petal.style.left = `${(i * 31 + 9) % 100}%`;
      petal.style.setProperty('--drift', `${Math.round(Math.random() * 140 - 70)}px`);
      petal.style.setProperty('--fall-duration', `${16 + (i % 6) * 2}s`);
      petal.style.animationDelay = `${-(i * 2.7)}s`;
      petalField.append(petal);
    }
  }

  const starFields = document.querySelectorAll('.sky-stars');
  starFields.forEach((field, fieldIndex) => {
    const count = fieldIndex === 0 ? 52 : 34;
    for (let i = 0; i < count; i += 1) {
      const star = document.createElement('span');
      star.className = 'star';
      star.textContent = i % 5 === 0 ? '✦' : '·';
      star.style.left = `${(i * 37 + 13) % 100}%`;
      star.style.top = `${(i * 61 + 7) % 100}%`;
      star.style.fontSize = `${i % 5 === 0 ? 10 + (i % 7) : 7 + (i % 5)}px`;
      star.style.setProperty('--duration', `${2 + (i % 5)}s`);
      star.style.animationDelay = `${(i % 9) / -2}s`;
      field.append(star);
    }
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.14 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  const letterStage = document.querySelector('.letter-stage');
  const letterButton = document.querySelector('.letter-button');
  letterButton.addEventListener('click', () => {
    const open = letterStage.classList.toggle('is-open');
    letterButton.setAttribute('aria-expanded', String(open));
    letterButton.innerHTML = open ? 'Cerrar mi carta <span aria-hidden="true">♡</span>' : 'Abrir mi carta <span aria-hidden="true">✉</span>';
  });

  const photoModal = document.querySelector('.photo-modal');
  const modalImage = photoModal.querySelector('img');
  const closeModal = () => photoModal.close();
  document.querySelectorAll('.polaroid').forEach(card => {
    const img = card.querySelector('img');
    img.addEventListener('load', () => { if (img.naturalWidth) img.classList.add('loaded'); });
    img.addEventListener('error', () => img.classList.remove('loaded'));
    if (img.complete && img.naturalWidth) img.classList.add('loaded');
    card.addEventListener('click', () => {
      if (!img.naturalWidth) return;
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      photoModal.querySelector('p').textContent = card.dataset.caption;
      photoModal.showModal();
    });
  });
  photoModal.querySelector('.modal-close').addEventListener('click', closeModal);
  photoModal.addEventListener('click', event => { if (event.target === photoModal) closeModal(); });

  const messages = [
    'Que este nuevo año te regale mil razones para sonreír.',
    'Ojalá cada sueño encuentre un camino para hacerse realidad.',
    'Por más aventuras, historias y recuerdos juntas. ♡',
    'Que siempre encuentres magia en las pequeñas cosas.',
    'Tu amistad es uno de mis regalos favoritos. ¡Te quiero mucho!',
    'Que la vida te sorprenda con todo lo bonito que mereces.',
    'Que nunca te falten personas que celebren tu luz.',
    'Un deseo secreto: muchísimos cumpleaños más a tu lado. ✧'
  ];
  const giftWrap = document.querySelector('.gift-wrap');
  const giftButton = document.querySelector('.gift-button');
  let lastMessage = -1;
  giftButton.addEventListener('click', () => {
    let next = Math.floor(Math.random() * messages.length);
    if (messages.length > 1 && next === lastMessage) next = (next + 1) % messages.length;
    lastMessage = next;
    document.querySelector('.wish-message').innerHTML = `${messages[next]} <span>✧</span>`;
    giftWrap.classList.remove('is-open');
    void giftWrap.offsetWidth;
    giftWrap.classList.add('is-open');
    const sparkles = giftWrap.querySelector('.gift-sparkles');
    sparkles.replaceChildren();
    if (!reducedMotion) {
      for (let i = 0; i < 16; i += 1) {
        const sparkle = document.createElement('span');
        sparkle.className = 'gift-sparkle';
        sparkle.textContent = i % 2 ? '✦' : '·';
        sparkle.style.left = '50%'; sparkle.style.top = '50%';
        sparkle.style.setProperty('--x', `${Math.random() * 260 - 130}px`);
        sparkle.style.setProperty('--y', `${Math.random() * -190 - 20}px`);
        sparkles.append(sparkle);
      }
    }
  });

  const lanternField = document.querySelector('.lantern-field');
  const addLantern = (x = Math.random() * 94 + 3) => {
    const lantern = document.createElement('span');
    lantern.className = 'lantern';
    lantern.style.left = `${x}%`;
    lantern.style.setProperty('--rise', `${reducedMotion ? 1 : 13 + Math.random() * 10}s`);
    lantern.style.setProperty('--drift', `${Math.random() * 110 - 55}px`);
    lanternField.append(lantern);
    lantern.addEventListener('animationend', () => lantern.remove(), { once: true });
  };
  if (!reducedMotion) {
    for (let i = 0; i < 15; i += 1) {
      const lantern = document.createElement('span');
      lantern.className = 'lantern';
      lantern.style.left = `${(i * 23 + 4) % 100}%`;
      lantern.style.bottom = `${(i * 41) % 105 - 15}px`;
      lantern.style.setProperty('--rise', `${19 + (i % 7) * 3}s`);
      lantern.style.setProperty('--drift', `${i % 2 ? 45 : -40}px`);
      lanternField.append(lantern);
    }
    window.setInterval(() => { if (document.visibilityState === 'visible' && lanternField.childElementCount < 22) addLantern(); }, 2200);
  }
  document.querySelector('.launch-button').addEventListener('click', event => {
    addLantern(40 + Math.random() * 20);
    if (!reducedMotion) { addLantern(35 + Math.random() * 12); addLantern(53 + Math.random() * 12); }
    event.currentTarget.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: reducedMotion ? 1 : 450 });
  });

  const music = document.querySelector('#birthday-music');
  const musicButton = document.querySelector('.music-toggle');
  musicButton.addEventListener('click', async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.setAttribute('aria-pressed', 'true');
        musicButton.setAttribute('aria-label', 'Pausar música');
        musicButton.querySelector('.music-label').textContent = 'Sonando';
      } catch {
        musicButton.setAttribute('aria-label', 'No se pudo reproducir musica.mp3');
        musicButton.querySelector('.music-label').textContent = 'Sin archivo';
      }
    } else {
      music.pause();
      musicButton.setAttribute('aria-pressed', 'false');
      musicButton.setAttribute('aria-label', 'Reproducir música');
      musicButton.querySelector('.music-label').textContent = 'Música';
    }
  });
  music.addEventListener('ended', () => musicButton.setAttribute('aria-pressed', 'false'));
})();
