(() => {
  const c = window.CARD_CONFIG;
  const $ = id => document.getElementById(id);
  $('name').textContent = $('print-name').textContent = c.name;
  $('title').textContent = $('print-title').textContent = c.title;
  $('whatsapp').href = 'https://wa.me/' + c.whatsapp.replace(/\D/g, '');
  $('phone').href = 'tel:' + c.phone;
  $('print-contact').textContent = 'WhatsApp +' + c.whatsapp;
  $('print-services').textContent = c.services.join(' · ');
  c.services.forEach((service, i) => {
    const card = document.createElement('div');
    card.className = 'service';
    const n = document.createElement('span');
    n.textContent = '0' + (i + 1);
    card.append(n, document.createTextNode(service));
    $('service-list').append(card);
  });
  const video = $('video');

  const mobileSound = $('mobile-sound');

if (c.video) {
  document.body.classList.add('has-video');

  mobileSound.addEventListener('click', () => {
    video.muted = false;
    video.currentTime = 0;

    video.play().then(() => {
      mobileSound.hidden = true;
      $('play').hidden = true;
    }).catch(console.error);
  });

  video.addEventListener('volumechange', () => {
    mobileSound.hidden = !video.muted;
  });
}

  video.style.cursor = 'pointer';

  video.addEventListener('click', () => {
    if (video.paused) {
      video.muted = false;
      video.play().catch(console.error);
    } else {
      video.pause();
    }
  });


  if (c.video) {
    video.src = c.video;
    video.muted = true;
    // video.autoplay = true;
    video.controls = false;
    video.playsInline = true;
    video.loop = true;
    video.play().catch(() => { });
    video.hidden = false;
    $('portrait').hidden = true;
    $('play').textContent = '▶ Activer le son';
    $('audio-note').textContent = 'Présentation vidéo.';
    video.addEventListener('error', () => {
      video.hidden = true;
      $('portrait').hidden = false;
      $('play').textContent = '▶ Écouter ma présentation';
      $('audio-note').textContent = 'Vidéo indisponible. Présentation vocale de synthèse.';
      c.video = '';
    });
  }
  let utterance;
  function reset() { $('stop').hidden = true; }
  $('play').addEventListener('click', () => {
    if (c.video) {
      video.muted = false;
      video.currentTime = 0;
      video.style.cursor = 'pointer';
      $('play').textContent = '▶ relancer la vidéo';
      video.play().catch(() => { $('audio-note').textContent = 'Utilisez les commandes de la vidéo pour la lire.'; });
      return;
    }
    if (!('speechSynthesis' in window)) {
      $('audio-note').textContent = c.speech;
      return;
    }
    speechSynthesis.cancel();
    utterance = new SpeechSynthesisUtterance(c.speech);
    utterance.lang = 'fr-FR';
    const voice = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith('fr'));
    if (voice) utterance.voice = voice;
    utterance.onend = reset;
    utterance.onerror = () => { reset(); $('audio-note').textContent = c.speech; };
    $('stop').hidden = false;
    speechSynthesis.speak(utterance);
  });
  $('stop').addEventListener('click', () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); reset(); });
  function publicUrl(value) {
    try {
      const u = new URL(value);
      if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return null;
      if (/^(localhost|127\.|0\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/.test(u.hostname)) return null;
      return u.href;
    } catch { return null; }
  }
  function makeQr(value) {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount(), margin = 4;
    let path = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (qr.isDark(y, x)) path += 'M' + (x + margin) + ' ' + (y + margin) + 'h1v1h-1z';
    }
    const size = n + margin * 2;
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR code de la carte" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="' + path + '" fill="black"/></svg>';
  }
  let ready = false;
  function generate() {
    const url = publicUrl($('url').value.trim());
    ready = false;
    $('qr').innerHTML = $('print-qr').innerHTML = '';
    if (!url) {
      $('qr-note').textContent = 'Saisissez l’adresse publique du site après sa mise en ligne.';
      return;
    }
    try {
      const svg = makeQr(url);
      $('qr').innerHTML = $('print-qr').innerHTML = svg;
      $('qr-note').textContent = 'QR prêt. Testez-le avec un téléphone avant impression.';
      ready = true;
    } catch { $('qr-note').textContent = 'Adresse trop longue pour le QR code.'; }
  }
  $('url').value = location.protocol.startsWith('http') ? location.href.split(/[?#]/)[0] : '';
  generate();
  $('url').addEventListener('input', () => { ready = false; $('qr-note').textContent = 'Actualisez le QR après modification.'; });
  $('generate').addEventListener('click', generate);
  $('download').addEventListener('click', () => {
    if (!ready) generate();
    if (!ready) return;
    const blob = new Blob([$('qr').innerHTML], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ralph-laurent-qr.svg';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $('print').addEventListener('click', () => {
    if (!ready) generate();
    if (ready) window.print();
  });
})();
