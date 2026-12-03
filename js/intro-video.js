// Reproductor de Vídeo Introductori Animat (Canvas 16:9 + Web Audio + Descàrrega .webm)
window.GiroiIntroVideo = (() => {
  const DURATION_SEC = 24;
  const SCENES = [
    {
      start: 0,
      end: 6,
      imgSrc: 'assets/intro-1-alerta.jpg',
      badge: 'ALERTA · ESCOLA GIROI',
      badgeColor: '#ef4444',
      text: "Una fuita al sistema de ventilació de l'aula Faig ha alliberat un núvol de microplàstics a l'Escola Giroi!",
      zoomFrom: 1.0,
      zoomTo: 1.12,
      panX: -18,
      particleColor: 'rgba(163, 230, 53, 0.65)'
    },
    {
      start: 6,
      end: 12,
      imgSrc: 'assets/intro-2-escola.jpg',
      badge: 'CONTAMINACIÓ A LES AULES',
      badgeColor: '#f59e0b',
      text: "La pol·lució s'està escampant de l'aula Faig cap a la resta d'aules. El nivell de contaminació puja al 100%!",
      zoomFrom: 1.1,
      zoomTo: 1.0,
      panX: 20,
      particleColor: 'rgba(250, 204, 21, 0.55)'
    },
    {
      start: 12,
      end: 18,
      imgSrc: 'assets/intro-3-missio.jpg',
      badge: 'BRIGADA ECO-GIROI · 6È PRIMÀRIA',
      badgeColor: '#10b981',
      text: 'Supereu 6 reptes de Matemàtiques, Llengua i Lògica per reunir el Codi Mestre i activar el Purificador Central!',
      zoomFrom: 1.0,
      zoomTo: 1.1,
      panX: 0,
      particleColor: 'rgba(52, 211, 153, 0.7)'
    },
    {
      start: 18,
      end: 24,
      imgSrc: null,
      badge: 'MISSIÓ ACTIVADA',
      badgeColor: '#38bdf8',
      text: "Operació Giroi Verd — Teniu 45 minuts per salvar l'Escola Giroi!",
      zoomFrom: 1.0,
      zoomTo: 1.0,
      panX: 0,
      particleColor: 'rgba(56, 189, 248, 0.7)'
    }
  ];

  const particles = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 73) % 960,
    y: (i * 41) % 540,
    r: 2 + (i % 5),
    vx: ((i % 7) - 3) * 0.35,
    vy: -0.4 - (i % 4) * 0.25
  }));

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let startTimeMs = 0;
  let pausedAtSec = 0;
  let isPlaying = false;
  let images = {};
  let audioCtx = null;
  let musicGain = null;
  let mediaDest = null;
  let scheduledTimers = [];
  let spokenScenes = new Set();
  let onFinishCallback = null;
  let onProgressCallback = null;

  function preloadImages() {
    SCENES.forEach((sc) => {
      if (sc.imgSrc && !images[sc.imgSrc]) {
        const img = new Image();
        img.src = sc.imgSrc;
        images[sc.imgSrc] = img;
      }
    });
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0.22;
      musicGain.connect(audioCtx.destination);

      if (audioCtx.createMediaStreamDestination) {
        mediaDest = audioCtx.createMediaStreamDestination();
        musicGain.connect(mediaDest);
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function stopMusic() {
    scheduledTimers.forEach((id) => clearTimeout(id));
    scheduledTimers = [];
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  function playSynthNote(freq, dur, type = 'triangle', vol = 0.14) {
    if (!audioCtx || !musicGain) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function playHeartbeat(vol = 0.25) {
    if (!audioCtx || !musicGain) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const now = audioCtx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(70, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.22);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(musicGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  function startSoundtrack(offsetSec = 0) {
    stopMusic();
    initAudio();
    if (!audioCtx) return;

    // Banda sonora de misteri i terror/suspens (drones greus, batecs i intervals dissonants)
    const cues = [
      // Drone greu inquietant (0s - 18s)
      { t: 0.0, f: 55.0, d: 6.0, type: 'sawtooth', v: 0.05 },
      { t: 0.0, f: 56.4, d: 6.0, type: 'sine', v: 0.09 },
      { t: 6.0, f: 49.0, d: 6.0, type: 'sawtooth', v: 0.055 },
      { t: 6.0, f: 50.2, d: 6.0, type: 'sine', v: 0.09 },
      { t: 12.0, f: 51.91, d: 6.0, type: 'sawtooth', v: 0.05 },

      // Motiu de misteri (segona menor i tríton)
      { t: 0.4, f: 329.63, d: 0.9, type: 'sine', v: 0.11 }, // E4
      { t: 1.3, f: 349.23, d: 1.1, type: 'sine', v: 0.12 }, // F4 (tensió)
      { t: 2.5, f: 246.94, d: 1.3, type: 'triangle', v: 0.1 }, // B3 (tríton amb F4)
      { t: 4.0, f: 261.63, d: 1.2, type: 'sine', v: 0.11 }, // C4

      { t: 6.2, f: 466.16, d: 0.8, type: 'sine', v: 0.09 }, // Bb4
      { t: 7.2, f: 440.0, d: 1.2, type: 'sine', v: 0.11 }, // A4
      { t: 8.6, f: 311.13, d: 1.4, type: 'triangle', v: 0.11 }, // Eb4 (tríton)
      { t: 10.2, f: 293.66, d: 1.5, type: 'sine', v: 0.12 }, // D4

      // Tensió creixent (12s - 18s)
      { t: 12.3, f: 329.63, d: 0.7, type: 'triangle', v: 0.12 },
      { t: 13.2, f: 349.23, d: 0.7, type: 'triangle', v: 0.13 },
      { t: 14.2, f: 392.0, d: 0.9, type: 'triangle', v: 0.14 },
      { t: 15.5, f: 440.0, d: 1.4, type: 'sine', v: 0.15 },

      // Resolució final èpica (18s - 24s)
      { t: 18.0, f: 220.0, d: 2.2, type: 'triangle', v: 0.16 },
      { t: 18.0, f: 523.25, d: 0.6, type: 'triangle', v: 0.18 },
      { t: 18.6, f: 659.25, d: 0.6, type: 'triangle', v: 0.18 },
      { t: 19.2, f: 783.99, d: 2.4, type: 'triangle', v: 0.2 }
    ];

    cues.forEach((cue) => {
      if (cue.t >= offsetSec) {
        const delayMs = (cue.t - offsetSec) * 1000;
        const id = setTimeout(() => {
          if (isPlaying) playSynthNote(cue.f, cue.d, cue.type, cue.v);
        }, delayMs);
        scheduledTimers.push(id);
      }
    });

    // Batecs de cor de suspens cada 1.2 segons fins al segon 17
    for (let t = 0.5; t < 17.5; t += 1.2) {
      if (t >= offsetSec) {
        const delayMs = (t - offsetSec) * 1000;
        const id1 = setTimeout(() => {
          if (isPlaying) playHeartbeat(0.24);
        }, delayMs);
        const id2 = setTimeout(() => {
          if (isPlaying) playHeartbeat(0.14);
        }, delayMs + 220);
        scheduledTimers.push(id1, id2);
      }
    }
  }

  function speakCatalan(text) {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      const utter = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const catVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ca'));
      if (catVoice) utter.voice = catVoice;
      utter.lang = 'ca-ES';
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    const lines = [];
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      if (context.measureText(testLine).width > maxWidth && n > 0) {
        lines.push(line.trim());
        line = words[n] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line.trim());
    lines.forEach((l, idx) => {
      context.fillText(l, x, y + idx * lineHeight);
    });
  }

  function drawFrame(elapsedSec) {
    if (!ctx) return;
    const W = 960;
    const H = 540;
    ctx.clearRect(0, 0, W, H);

    const sceneIndex = Math.min(
      SCENES.length - 1,
      Math.max(0, SCENES.findIndex((s) => elapsedSec >= s.start && elapsedSec < s.end))
    );
    const scene = SCENES[sceneIndex];
    const localProgress = Math.min(1, Math.max(0, (elapsedSec - scene.start) / (scene.end - scene.start)));

    if (!spokenScenes.has(sceneIndex) && isPlaying) {
      spokenScenes.add(sceneIndex);
      speakCatalan(scene.text);
    }

    // Fons
    ctx.fillStyle = '#09131c';
    ctx.fillRect(0, 0, W, H);

    if (scene.imgSrc && images[scene.imgSrc] && images[scene.imgSrc].complete) {
      const img = images[scene.imgSrc];
      const zoom = scene.zoomFrom + (scene.zoomTo - scene.zoomFrom) * localProgress;
      const offsetX = scene.panX * localProgress;
      const drawW = W * zoom;
      const drawH = H * zoom;
      const drawX = (W - drawW) / 2 + offsetX;
      const drawY = (H - drawH) / 2;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      // Vignette cinematogràfica
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(9, 19, 28, 0.45)');
      grad.addColorStop(0.55, 'rgba(9, 19, 28, 0.15)');
      grad.addColorStop(1, 'rgba(9, 19, 28, 0.88)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    } else {
      // Escena final de títol
      const rad = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 420);
      rad.addColorStop(0, '#064e3b');
      rad.addColorStop(1, '#09131c');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, W, H);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 54px "Segoe UI", sans-serif';
      ctx.fillText('OPERACIÓ GIROI VERD', W / 2, 235);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '600 24px "Segoe UI", sans-serif';
      ctx.fillText('ESCAPE ROOM EDUCATIU · ESCOLA GIROI (6È)', W / 2, 285);
    }

    // Partícules animades
    ctx.fillStyle = scene.particleColor;
    particles.forEach((p) => {
      const px = (p.x + elapsedSec * 30 * p.vx + W) % W;
      const py = (p.y + elapsedSec * 35 * p.vy + H) % H;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Marc d'alerta si és escena 1 o 2
    if (sceneIndex <= 1) {
      const pulse = 0.25 + 0.25 * Math.sin(elapsedSec * 6);
      ctx.strokeStyle = `rgba(239, 68, 68, ${pulse})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, W - 10, H - 10);
    }

    // Etiqueta superior
    ctx.fillStyle = scene.badgeColor;
    ctx.beginPath();
    ctx.roundRect(32, 26, 360, 34, 17);
    ctx.fill();

    ctx.fillStyle = '#09131c';
    ctx.textAlign = 'left';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText(scene.badge, 50, 48);

    // Subtítols inferiors
    ctx.fillStyle = 'rgba(9, 19, 28, 0.82)';
    ctx.beginPath();
    ctx.roundRect(40, H - 118, W - 80, 92, 12);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.font = '600 22px "Segoe UI", sans-serif';
    wrapText(ctx, scene.text, W / 2, H - 80, W - 130, 30);

    // Barra de progrés interna del vídeo
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(0, H - 6, W * Math.min(1, elapsedSec / DURATION_SEC), 6);
  }

  function loop(now) {
    if (!isPlaying) return;
    const elapsedSec = (now - startTimeMs) / 1000;
    if (elapsedSec >= DURATION_SEC) {
      drawFrame(DURATION_SEC - 0.01);
      pause();
      pausedAtSec = DURATION_SEC;
      if (onProgressCallback) onProgressCallback(DURATION_SEC, DURATION_SEC);
      if (onFinishCallback) onFinishCallback();
      return;
    }
    pausedAtSec = elapsedSec;
    drawFrame(elapsedSec);
    if (onProgressCallback) onProgressCallback(elapsedSec, DURATION_SEC);
    rafId = requestAnimationFrame(loop);
  }

  function init(canvasEl, { onProgress, onFinish } = {}) {
    canvas = canvasEl;
    ctx = canvas.getContext('2d');
    onProgressCallback = onProgress;
    onFinishCallback = onFinish;
    preloadImages();
    drawFrame(0);
  }

  function play() {
    if (!canvas) return;
    if (pausedAtSec >= DURATION_SEC) {
      pausedAtSec = 0;
      spokenScenes.clear();
    }
    isPlaying = true;
    startTimeMs = performance.now() - pausedAtSec * 1000;
    startSoundtrack(pausedAtSec);
    rafId = requestAnimationFrame(loop);
  }

  function pause() {
    isPlaying = false;
    if (rafId) cancelAnimationFrame(rafId);
    stopMusic();
  }

  function restart() {
    pause();
    pausedAtSec = 0;
    spokenScenes.clear();
    play();
  }

  function downloadWebm(onDone) {
    if (!canvas || !window.MediaRecorder) {
      alert('El teu navegador no admet la gravació directa a .webm. Pots reproduir la intro directament aquí!');
      if (onDone) onDone(false);
      return;
    }

    restart();
    const videoStream = canvas.captureStream(30);
    const tracks = [...videoStream.getVideoTracks()];
    if (mediaDest && mediaDest.stream) {
      tracks.push(...mediaDest.stream.getAudioTracks());
    }
    const combinedStream = new MediaStream(tracks);
    const chunks = [];
    const recorder = new MediaRecorder(combinedStream, { mimeType: 'video/webm' });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'operacio-giroi-verd-intro.webm';
      a.click();
      URL.revokeObjectURL(url);
      if (onDone) onDone(true);
    };

    recorder.start();
    setTimeout(() => {
      if (recorder.state === 'recording') {
        recorder.stop();
      }
    }, DURATION_SEC * 1000 + 250);
  }

  return {
    init,
    play,
    pause,
    restart,
    downloadWebm,
    isPlaying: () => isPlaying,
    DURATION_SEC
  };
})();
