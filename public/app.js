(() => {
  const c = window.CARD_CONFIG;
  const $ = id => document.getElementById(id);
  $('name').textContent = c.name;
  $('title').textContent = c.title;
  const whatsapp = 'https://wa.me/' + c.whatsapp.replace(/\D/g, '');
  $('whatsapp').href = whatsapp;
  $('phone').href = 'tel:' + c.phone.replace(/\s/g, '');
  $('advert-contact').href = whatsapp + '?text=' + encodeURIComponent('Bonjour Ralph, je souhaite discuter de mon projet numérique.');
  c.services.forEach((service, i) => {
    const card = document.createElement('div');
    card.className = 'service';
    const number = document.createElement('span');
    number.textContent = String(i + 1).padStart(2, '0');
    card.append(number, document.createTextNode(service));
    $('service-list').append(card);
  });

  const hero = $('video');
  const ad = $('advert-video');
  const mobileSound = $('mobile-sound');
  const play = $('play');
  const adPlay = $('advert-play');
  function syncSound() {
    mobileSound.hidden = !hero.muted || !c.video;
    play.hidden = !hero.muted || !c.video;
  }
  function enableSound() {
    ad.pause();
    hero.muted = false;
    hero.currentTime = 0;
    hero.play().then(syncSound).catch(() => {
      $('audio-note').textContent = 'Appuyez sur la vidéo pour relancer la présentation.';
    });
  }
  if (c.video) {
    document.body.classList.add('has-video');
    hero.muted = true;
    hero.playsInline = true;
    hero.loop = true;
    hero.controls = false;
    hero.src = c.video;
    hero.hidden = false;
    $('portrait').hidden = true;
    hero.play().catch(() => { $('audio-note').textContent = 'Appuyez sur Activer le son pour démarrer.'; });
    hero.addEventListener('volumechange', syncSound);
    mobileSound.addEventListener('click', enableSound);
    play.addEventListener('click', enableSound);
    hero.addEventListener('click', () => {
      if (hero.paused) { ad.pause(); hero.play().catch(console.error); }
      else hero.pause();
    });
    hero.addEventListener('play', () => ad.pause());
    hero.addEventListener('error', () => {
      c.video = '';
      hero.hidden = true;
      $('portrait').hidden = false;
      mobileSound.hidden = true;
      play.hidden = true;
      $('audio-note').textContent = 'La vidéo de présentation est indisponible.';
    });
    syncSound();
  } else {
    mobileSound.hidden = true;
    play.hidden = true;
  }

  function syncAd() {
    const playing = !ad.paused && !ad.ended;
    adPlay.textContent = playing ? 'Ⅱ Mettre en pause' : ad.ended ? '↻ Revoir la publicité' : ad.currentTime > 0 ? '▶ Reprendre la publicité' : '▶ Voir la publicité';
    adPlay.setAttribute('aria-pressed', String(playing));
  }
  function toggleAd() {
    if (!ad.paused) { ad.pause(); return; }
    if (ad.ended) ad.currentTime = 0;
    hero.pause();
    ad.muted = false;
    ad.play().catch(() => { $('advert-note').textContent = 'La publicité ne peut pas être lue pour le moment.'; });
  }
  adPlay.addEventListener('click', toggleAd);
  ad.addEventListener('click', toggleAd);
  ad.addEventListener('play', () => { hero.pause(); $('advert-note').textContent = ''; syncAd(); });
  ad.addEventListener('pause', syncAd);
  ad.addEventListener('ended', syncAd);
  ad.addEventListener('error', () => {
    $('advert-note').textContent = 'La publicité est momentanément indisponible.';
  });
  syncAd();
})();
