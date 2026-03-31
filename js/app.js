(function () {
  'use strict';

  /* ═══════════════════ UTILITIES ═══════════════════ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ═══════════════════ 1. LOADING SCREEN ═══════════════════ */
  window.addEventListener('load', () => {
    setTimeout(() => {
      $('#loading-screen').classList.add('hidden');
      document.body.style.overflow = '';
      initFloatingPetals();
    }, 2800);
  });
  document.body.style.overflow = 'hidden';

  /* ═══════════════════ 2. FLOATING PETALS ═══════════════════ */
  function initFloatingPetals() {
    const container = $('#floating-petals');
    const colors = ['#F4A0B5', '#FFD6E0', '#E8C4B8', '#BA90C6', '#D4A574'];
    for (let i = 0; i < 20; i++) {
      const petal = document.createElement('span');
      petal.className = 'float-petal';
      petal.style.left = Math.random() * 100 + '%';
      petal.style.animationDuration = (6 + Math.random() * 8) + 's';
      petal.style.animationDelay = Math.random() * 10 + 's';
      petal.style.width = (8 + Math.random() * 10) + 'px';
      petal.style.height = petal.style.width;
      petal.style.background = colors[Math.floor(Math.random() * colors.length)];
      petal.style.opacity = 0;
      container.appendChild(petal);
    }
  }

  /* ═══════════════════ 3. SCROLL PROGRESS BAR ═══════════════════ */
  const progressBar = $('#scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      progressBar.style.width = (scrollTop / docHeight * 100) + '%';
    }
  }, { passive: true });

  /* ═══════════════════ 4. AUDIO PLAYER ═══════════════════ */
  const audioBtn = $('#audio-btn');
  const bgMusic = $('#bg-music');
  bgMusic.volume = 0.4;

  audioBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        audioBtn.classList.add('playing');
        audioBtn.querySelector('.audio-label').textContent = 'Pausar';
      }).catch(() => {});
    } else {
      bgMusic.pause();
      audioBtn.classList.remove('playing');
      audioBtn.querySelector('.audio-label').textContent = 'Música';
    }
  });

  /* ═══════════════════ 5. ENVELOPE ═══════════════════ */
  const envelope = $('#envelope');
  const envelopeSection = $('#envelope-section');
  let envelopeOpened = false;

  envelopeSection.addEventListener('click', () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelope.classList.add('open');
    $('.envelope-hint').style.opacity = '0';

    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        audioBtn.classList.add('playing');
        audioBtn.querySelector('.audio-label').textContent = 'Pausar';
      }).catch(() => {});
    }

    setTimeout(() => {
      window.scrollTo({ top: envelopeSection.offsetHeight, behavior: 'smooth' });
    }, 2200);
  });

  /* ═══════════════════ 6. TYPEWRITER EFFECT ═══════════════════ */
  const letterText = `Hoy es un día muy especial, porque celebramos la vida de la mujer más increíble que conozco: tú.

Hace 50 años el mundo recibió a alguien que lo cambiaría todo con su amor, su fuerza y su sonrisa. Cada día agradezco tenerte como mamá.

Aunque la distancia nos separe en este momento, quiero que sepas que mi corazón siempre está contigo. No hay kilómetros que puedan borrar todo lo que has hecho por mí, todo lo que me has enseñado, todo lo que significas.

Eres mi ejemplo, mi refugio y mi mayor orgullo. Gracias por cada sacrificio, cada abrazo y cada palabra de aliento.

¡Feliz cumpleaños, mamita! Que este nuevo año de vida te traiga toda la felicidad que mereces.`;

  let typewriterStarted = false;

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    const container = $('#typewriter-text');
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    container.appendChild(cursor);

    let i = 0;
    const speed = 30;

    function type() {
      if (i < letterText.length) {
        const char = letterText[i];
        if (char === '\n') {
          container.insertBefore(document.createElement('br'), cursor);
        } else {
          container.insertBefore(document.createTextNode(char), cursor);
        }
        i++;
        setTimeout(type, char === '.' || char === '!' || char === '?' ? speed * 6 : speed);
      } else {
        setTimeout(() => {
          cursor.remove();
          $('#letter-signature').classList.add('visible');
        }, 500);
      }
    }
    type();
  }

  /* ═══════════════════ 7. AGE COUNTER ═══════════════════ */
  function initSparkles() {
    const field = $('.sparkle-field');
    for (let i = 0; i < 30; i++) {
      const s = document.createElement('span');
      s.className = 'sparkle';
      s.style.left = Math.random() * 100 + '%';
      s.style.top = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 3 + 's';
      s.style.animationDuration = (1.5 + Math.random() * 2) + 's';
      field.appendChild(s);
    }
  }
  initSparkles();

  /* ═══════════════════ 8. GSAP SCROLL ANIMATIONS ═══════════════════ */
  gsap.registerPlugin(ScrollTrigger);

  $$('.fade-in').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => el.classList.add('visible'),
    });
  });

  ScrollTrigger.create({
    trigger: '#letter-section',
    start: 'top 60%',
    onEnter: startTypewriter,
  });

  const counterEl = $('#age-counter');
  ScrollTrigger.create({
    trigger: '#counter-section',
    start: 'top 70%',
    onEnter: () => {
      gsap.to({ val: 0 }, {
        val: 50,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: function () { counterEl.textContent = Math.floor(this.targets()[0].val); },
      });
    },
    once: true,
  });

  const tl = $('#timeline-line');
  if (tl) {
    ScrollTrigger.create({
      trigger: '#timeline-section',
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true,
      onUpdate: (self) => {
        const line = tl.querySelector('::after') || tl;
        tl.style.setProperty('--progress', self.progress);
      },
    });
    gsap.set(tl, { '--progress': 0 });
    const style = document.createElement('style');
    style.textContent = `
      .timeline-line::after {
        height: calc(var(--progress, 0) * 100%) !important;
      }
    `;
    document.head.appendChild(style);

    ScrollTrigger.create({
      trigger: '#timeline-section',
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: 0.5,
      onUpdate: (self) => {
        tl.style.setProperty('--progress', self.progress);
      },
    });
  }

  ScrollTrigger.create({
    trigger: '#closing-section',
    start: 'top 60%',
    onEnter: () => {
      $('.closing-line').classList.add('visible');
      launchClosingConfetti();
    },
    once: true,
  });

  /* ═══════════════════ 9. GALLERY LIGHTBOX ═══════════════════ */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');

  $$('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src;
      if (!src) return;
      lightboxImg.src = src;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  $('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    setTimeout(() => { lightboxImg.src = ''; }, 400);
  }

  /* ═══════════════════ 10. CAKE CANDLES ═══════════════════ */
  const candles = $$('.candle');
  let blownCount = 0;

  candles.forEach(candle => {
    candle.addEventListener('click', () => {
      if (candle.classList.contains('blown')) return;
      candle.classList.add('blown');
      blownCount++;

      if (blownCount === candles.length) {
        setTimeout(() => {
          $('#cake-message').classList.add('visible');
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.7 },
            colors: ['#F4A0B5', '#FFD6E0', '#BA90C6', '#D4A574', '#E8C4B8'],
          });
        }, 400);
      }
    });
  });

  /* ═══════════════════ 11. SCRATCH CARD ═══════════════════ */
  function initScratchCard() {
    const canvas = $('#scratch-canvas');
    const card = $('#scratch-card');
    if (!canvas || !card) return;

    const ctx = canvas.getContext('2d');
    let isScratching = false;
    let scratchedPixels = 0;

    function resizeCanvas() {
      canvas.width = card.offsetWidth;
      canvas.height = card.offsetHeight;
      drawOverlay();
    }

    function drawOverlay() {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#D4A574');
      gradient.addColorStop(0.5, '#E8CDB0');
      gradient.addColorStop(1, '#B76E79');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.font = `${Math.min(canvas.width * 0.06, 18)}px Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('✨ Raspa aquí ✨', canvas.width / 2, canvas.height / 2);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches ? e.touches[0] : e;
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    }

    function scratch(e) {
      if (!isScratching) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
      ctx.fill();
      checkScratchProgress();
    }

    function checkScratchProgress() {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;
      for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] === 0) transparent++;
      }
      const total = imageData.data.length / 4;
      if (transparent / total > 0.45) {
        canvas.style.transition = 'opacity .8s ease';
        canvas.style.opacity = '0';
        setTimeout(() => { canvas.style.display = 'none'; }, 800);
      }
    }

    canvas.addEventListener('mousedown', (e) => { isScratching = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', () => { isScratching = false; });
    canvas.addEventListener('mouseleave', () => { isScratching = false; });

    canvas.addEventListener('touchstart', (e) => { isScratching = true; scratch(e); }, { passive: false });
    canvas.addEventListener('touchmove', scratch, { passive: false });
    canvas.addEventListener('touchend', () => { isScratching = false; });
  }

  initScratchCard();

  /* ═══════════════════ 12. BALLOONS ═══════════════════ */
  const balloonPopup = $('#balloon-popup');
  const balloonPopupText = $('#balloon-popup-text');
  let popupTimeout;

  $$('.balloon').forEach(balloon => {
    balloon.addEventListener('click', () => {
      if (balloon.classList.contains('popped')) return;
      balloon.classList.add('popped');

      const msg = balloon.dataset.msg;
      balloonPopupText.textContent = msg;
      balloonPopup.classList.add('visible');

      clearTimeout(popupTimeout);
      popupTimeout = setTimeout(() => {
        balloonPopup.classList.remove('visible');
      }, 2500);
    });
  });

  /* ═══════════════════ 13. PHOTO BOOTH ═══════════════════ */
  const startCameraBtn = $('#start-camera');
  const captureBtn = $('#capture-photo');
  const downloadBtn = $('#download-photo');
  const cameraFeed = $('#camera-feed');
  const boothCanvas = $('#photobooth-canvas');
  const yamilOverlay = $('#yamil-overlay');
  const photoResult = $('#photo-result');
  const resultImg = $('#result-img');
  const boothPreview = $('#photobooth-preview');

  let cameraStream = null;
  let capturedDataUrl = null;

  startCameraBtn.addEventListener('click', async () => {
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      cameraFeed.srcObject = cameraStream;
      captureBtn.disabled = false;
      startCameraBtn.textContent = 'Cámara activa';
      startCameraBtn.disabled = true;
    } catch (err) {
      alert('No se pudo acceder a la cámara. Asegúrate de dar permiso.');
    }
  });

  captureBtn.addEventListener('click', () => {
    if (!cameraStream) return;

    const flash = document.createElement('div');
    flash.className = 'flash-overlay';
    boothPreview.appendChild(flash);
    setTimeout(() => flash.remove(), 600);

    const ctx = boothCanvas.getContext('2d');
    const w = cameraFeed.videoWidth || 640;
    const h = cameraFeed.videoHeight || 480;
    boothCanvas.width = w;
    boothCanvas.height = h;

    ctx.save();
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(cameraFeed, 0, 0, w, h);
    ctx.restore();

    const yamilImg = new Image();
    yamilImg.crossOrigin = 'anonymous';
    yamilImg.onload = () => {
      const yH = h * 0.7;
      const yW = yamilImg.width * (yH / yamilImg.height);
      ctx.save();
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(yamilImg, w * 0.05, h - yH, yW, yH);
      ctx.restore();

      ctx.fillStyle = 'rgba(45, 27, 78, 0.6)';
      ctx.fillRect(0, h - 50, w, 50);
      ctx.font = `${Math.max(w * 0.028, 14)}px Dancing Script, cursive`;
      ctx.fillStyle = '#FFD6E0';
      ctx.textAlign = 'center';
      ctx.fillText('Feliz Cumpleaños Mamita Rossio ♥', w / 2, h - 18);

      capturedDataUrl = boothCanvas.toDataURL('image/png');
      resultImg.src = capturedDataUrl;
      photoResult.style.display = 'block';
      downloadBtn.style.display = 'inline-flex';
    };
    yamilImg.src = yamilOverlay.src;
  });

  downloadBtn.addEventListener('click', () => {
    if (!capturedDataUrl) return;
    const a = document.createElement('a');
    a.href = capturedDataUrl;
    a.download = 'foto-con-yamil-cumple-mamita.png';
    a.click();
  });

  /* ═══════════════════ 14. CLOSING CONFETTI ═══════════════════ */
  function launchClosingConfetti() {
    const colors = ['#F4A0B5', '#FFD6E0', '#BA90C6', '#D4A574', '#E8C4B8', '#B76E79'];
    const duration = 4000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

})();
