(() => {
  const { ROOMS } = window.GiroiChallenges;
  const TOTAL_SECONDS = 45 * 60;

  const state = {
    teamName: '',
    timerEnabled: true,
    secondsLeft: TOTAL_SECONDS,
    elapsedSeconds: 0,
    timerId: null,
    currentRoomIndex: 0,
    unlockedUpTo: 0,
    solvedRooms: new Set(),
    savedAnswers: {},
    hintsRevealed: {}, // roomId -> count
    totalHintsUsed: 0,
    totalAttempts: 0
  };

  // DOM Elements
  const screens = {
    start: document.getElementById('screen-start'),
    intro: document.getElementById('screen-intro'),
    game: document.getElementById('screen-game'),
    victory: document.getElementById('screen-victory')
  };

  const startForm = document.getElementById('start-form');
  const teamInput = document.getElementById('team-name');
  const timerCheckbox = document.getElementById('timer-enabled');
  const introCheckbox = document.getElementById('intro-enabled');
  const btnWatchIntro = document.getElementById('btn-watch-intro');

  // Intro Video Elements
  const introCanvas = document.getElementById('intro-canvas');
  const introTimeLabel = document.getElementById('intro-time-label');
  const btnIntroPlay = document.getElementById('btn-intro-play');
  const btnIntroRestart = document.getElementById('btn-intro-restart');
  const btnIntroDownload = document.getElementById('btn-intro-download');
  const btnIntroSkip = document.getElementById('btn-intro-skip');
  let introReturnToGame = false;

  const hudTeam = document.getElementById('hud-team');
  const pollutionPct = document.getElementById('pollution-pct');
  const pollutionBar = document.getElementById('pollution-bar');
  const timerBox = document.getElementById('timer-box');
  const timerDisplay = document.getElementById('timer-display');
  const btnSound = document.getElementById('btn-sound');
  const btnHome = document.getElementById('btn-home');

  const roomMap = document.getElementById('room-map');
  const keysInventory = document.getElementById('keys-inventory');

  const roomBadge = document.getElementById('room-badge');
  const subjectBadge = document.getElementById('subject-badge');
  const curriculumTag = document.getElementById('curriculum-tag');
  const roomTitle = document.getElementById('room-title');
  const roomIllustration = document.getElementById('room-illustration');
  const roomNarrative = document.getElementById('room-narrative');
  const challengeForm = document.getElementById('challenge-form');
  const challengeBody = document.getElementById('challenge-body');
  const feedbackBox = document.getElementById('feedback-box');
  const btnValidate = document.getElementById('btn-validate');
  const btnHint = document.getElementById('btn-hint');
  const hintsLeftSpan = document.getElementById('hints-left');
  const btnNextRoom = document.getElementById('btn-next-room');
  const hintsContainer = document.getElementById('hints-container');

  // Victory elements
  const victoryTeam = document.getElementById('victory-team');
  const statTime = document.getElementById('stat-time');
  const statRooms = document.getElementById('stat-rooms');
  const statAttempts = document.getElementById('stat-attempts');
  const statHints = document.getElementById('stat-hints');
  const diplomaName = document.getElementById('diploma-name');
  const diplomaDate = document.getElementById('diploma-date');
  const btnPrintDiploma = document.getElementById('btn-print-diploma');
  const btnPlayAgain = document.getElementById('btn-play-again');

  // Teacher Modal
  const btnTeacherMode = document.getElementById('btn-teacher-mode');
  const teacherModal = document.getElementById('teacher-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const teacherPinInput = document.getElementById('teacher-pin');
  const btnUnlockTeacher = document.getElementById('btn-unlock-teacher');
  const teacherPinGate = document.getElementById('teacher-pin-gate');
  const teacherPinError = document.getElementById('teacher-pin-error');
  const teacherSolutions = document.getElementById('teacher-solutions');
  const teacherSolutionsList = document.getElementById('teacher-solutions-list');
  const btnTeacherPdf = document.getElementById('btn-teacher-pdf');

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove('active'));
    screens[name].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    state.timerId = setInterval(() => {
      state.elapsedSeconds += 1;
      if (state.timerEnabled && state.secondsLeft > 0) {
        state.secondsLeft -= 1;
      }
      updateTimerUI();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI() {
    if (!state.timerEnabled) {
      timerDisplay.textContent = `Temps: ${formatTime(state.elapsedSeconds)}`;
      timerBox.classList.remove('urgent');
      return;
    }
    timerDisplay.textContent = formatTime(state.secondsLeft);
    if (state.secondsLeft <= 300) {
      timerBox.classList.add('urgent');
    } else {
      timerBox.classList.remove('urgent');
    }
  }

  function updatePollutionHUD() {
    const solvedCount = state.solvedRooms.size;
    const pct = Math.max(0, Math.round(100 - (solvedCount / ROOMS.length) * 100));
    pollutionPct.textContent = `${pct}%`;
    pollutionBar.style.width = `${pct}%`;
  }

  function renderSidebar() {
    roomMap.innerHTML = '';
    ROOMS.forEach((room, idx) => {
      const isSolved = state.solvedRooms.has(room.id);
      const isFinalRoom = idx === ROOMS.length - 1;
      const allPreviousSolved = state.solvedRooms.size >= ROOMS.length - 1;
      const isUnlocked = isFinalRoom ? allPreviousSolved || isSolved : true;
      const isActive = idx === state.currentRoomIndex;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `room-btn${isActive ? ' active' : ''}${isSolved ? ' solved' : ''}`;
      btn.disabled = !isUnlocked;

      const statusIcon = isSolved ? '✅' : isUnlocked ? '🔓' : '🔒';
      btn.innerHTML = `
        <span class="room-btn-info">
          <span class="room-btn-title">${room.id}. ${room.shortTitle}</span>
          <span class="room-btn-sub">${room.subject}</span>
        </span>
        <span aria-hidden="true">${statusIcon}</span>
      `;

      btn.addEventListener('click', () => {
        state.currentRoomIndex = idx;
        renderCurrentRoom();
      });

      roomMap.appendChild(btn);
    });

    keysInventory.innerHTML = '';
    ROOMS.forEach((room) => {
      const isSolved = state.solvedRooms.has(room.id);
      const slot = document.createElement('div');
      slot.className = `key-slot${isSolved ? ' collected' : ''}`;
      slot.innerHTML = `
        <span>Sala ${room.id}</span>
        <span class="key-code">${isSolved ? room.codeFragment : '??'}</span>
      `;
      keysInventory.appendChild(slot);
    });
  }

  function renderCurrentRoom() {
    const room = ROOMS[state.currentRoomIndex];
    const isSolved = state.solvedRooms.has(room.id);
    const saved = state.savedAnswers[room.id] || {};

    roomBadge.textContent = `Sala ${room.id} de ${ROOMS.length}`;
    subjectBadge.textContent = room.subject;
    subjectBadge.className = `badge ${room.subjectClass}`;
    curriculumTag.textContent = room.curriculumTag;
    roomTitle.textContent = room.title;
    roomIllustration.innerHTML = room.illustration;
    roomNarrative.innerHTML = room.narrative;

    challengeBody.innerHTML = room.extraHtml || '';

    room.questions.forEach((q) => {
      const block = document.createElement('div');
      block.className = 'question-block';

      const title = document.createElement('p');
      title.className = 'q-title';
      title.innerHTML = q.label;
      block.appendChild(title);

      if (q.type === 'number' || q.type === 'text') {
        const row = document.createElement('div');
        row.className = 'inline-input-row';

        const input = document.createElement('input');
        input.type = q.type === 'number' ? 'number' : 'text';
        input.step = 'any';
        input.name = q.id;
        input.id = q.id;
        input.placeholder = q.placeholder || '';
        input.value = saved[q.id] !== undefined ? saved[q.id] : '';
        input.disabled = isSolved;
        input.required = true;

        row.appendChild(input);

        if (q.unit) {
          const unitSpan = document.createElement('span');
          unitSpan.textContent = q.unit;
          unitSpan.style.color = 'var(--text-muted)';
          row.appendChild(unitSpan);
        }

        block.appendChild(row);
      } else if (q.type === 'radio') {
        const grid = document.createElement('div');
        grid.className = 'options-grid';

        q.options.forEach((opt) => {
          const label = document.createElement('label');
          label.className = 'option-pill';

          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = q.id;
          radio.value = opt.value;
          radio.checked = saved[q.id] === opt.value;
          radio.disabled = isSolved;

          const text = document.createElement('span');
          text.textContent = opt.label;

          label.appendChild(radio);
          label.appendChild(text);
          grid.appendChild(label);
        });

        block.appendChild(grid);
      }

      challengeBody.appendChild(block);
    });

    // Reset feedback / buttons
    if (isSolved) {
      feedbackBox.className = 'feedback-box success';
      feedbackBox.innerHTML = `Sala superada! Fragment de clau recollit: <strong>${room.codeFragment}</strong>.`;
      feedbackBox.classList.remove('hidden');
      btnValidate.classList.add('hidden');
      if (state.currentRoomIndex < ROOMS.length - 1) {
        btnNextRoom.textContent = 'Anar a la següent sala →';
        btnNextRoom.classList.remove('hidden');
      } else {
        btnNextRoom.textContent = 'Veure resultat final →';
        btnNextRoom.classList.remove('hidden');
      }
    } else {
      feedbackBox.classList.add('hidden');
      btnValidate.classList.remove('hidden');
      btnNextRoom.classList.add('hidden');
    }

    renderHints(room);
    renderSidebar();
    updatePollutionHUD();
  }

  function renderHints(room) {
    const revealedCount = state.hintsRevealed[room.id] || 0;
    const remaining = Math.max(0, room.hints.length - revealedCount);
    hintsLeftSpan.textContent = remaining;
    btnHint.disabled = remaining === 0 || state.solvedRooms.has(room.id);

    if (revealedCount === 0) {
      hintsContainer.classList.add('hidden');
      hintsContainer.innerHTML = '';
      return;
    }

    hintsContainer.classList.remove('hidden');
    const penaltyNote = state.timerEnabled
      ? '<p style="color: var(--rose); font-weight: 700;">⚠️ Penalització aplicada: -3 minuts per cada pista utilitzada.</p>'
      : '';
    hintsContainer.innerHTML =
      penaltyNote +
      room.hints
        .slice(0, revealedCount)
        .map((h) => `<p>💡 ${h}</p>`)
        .join('');
  }

  function collectFormAnswers(room) {
    const answers = {};
    room.questions.forEach((q) => {
      if (q.type === 'radio') {
        const checked = challengeForm.querySelector(`input[name="${q.id}"]:checked`);
        answers[q.id] = checked ? checked.value : '';
      } else {
        const input = challengeForm.querySelector(`input[name="${q.id}"]`);
        answers[q.id] = input ? input.value : '';
      }
    });
    return answers;
  }

  challengeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const room = ROOMS[state.currentRoomIndex];
    if (state.solvedRooms.has(room.id)) return;

    const answers = collectFormAnswers(room);
    state.savedAnswers[room.id] = answers;
    state.totalAttempts += 1;

    const result = room.validate(answers);
    feedbackBox.classList.remove('hidden');

    if (result.ok) {
      SoundFX.playSuccess();
      state.solvedRooms.add(room.id);
      if (state.currentRoomIndex + 1 > state.unlockedUpTo && state.currentRoomIndex + 1 < ROOMS.length) {
        state.unlockedUpTo = state.currentRoomIndex + 1;
      }

      feedbackBox.className = 'feedback-box success';
      feedbackBox.innerHTML = result.message;

      if (state.solvedRooms.size === ROOMS.length) {
        SoundFX.playVictory();
        btnNextRoom.textContent = 'Activar Purificador i Veure Diploma →';
      } else {
        btnNextRoom.textContent = 'Anar a la següent sala →';
      }
      btnValidate.classList.add('hidden');
      btnNextRoom.classList.remove('hidden');
      renderSidebar();
      updatePollutionHUD();
    } else {
      SoundFX.playError();
      if (state.timerEnabled) {
        state.secondsLeft = Math.max(0, state.secondsLeft - 60);
        updateTimerUI();
      }
      const timePenalty = state.timerEnabled ? ' <strong>(-1 minut del temporitzador)</strong>' : '';
      feedbackBox.className = 'feedback-box error';
      feedbackBox.innerHTML = result.message + timePenalty;
    }
  });

  btnHint.addEventListener('click', () => {
    const room = ROOMS[state.currentRoomIndex];
    const current = state.hintsRevealed[room.id] || 0;
    if (current < room.hints.length) {
      state.hintsRevealed[room.id] = current + 1;
      state.totalHintsUsed += 1;
      if (state.timerEnabled) {
        state.secondsLeft = Math.max(0, state.secondsLeft - 180);
        updateTimerUI();
      }
      SoundFX.playHint();
      renderHints(room);
    }
  });

  btnNextRoom.addEventListener('click', () => {
    if (state.solvedRooms.size === ROOMS.length) {
      showVictory();
    } else if (state.currentRoomIndex < ROOMS.length - 1) {
      state.currentRoomIndex += 1;
      renderCurrentRoom();
    }
  });

  function showVictory() {
    stopTimer();
    victoryTeam.textContent = state.teamName;
    statTime.textContent = formatTime(state.elapsedSeconds);
    statRooms.textContent = `${state.solvedRooms.size} / ${ROOMS.length}`;
    statAttempts.textContent = state.totalAttempts;
    statHints.textContent = state.totalHintsUsed;

    diplomaName.textContent = state.teamName;
    const today = new Date().toLocaleDateString('ca-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    diplomaDate.textContent = `Escola Giroi · ${today}`;
    showScreen('victory');
  }

  function resetGame() {
    stopTimer();
    state.secondsLeft = TOTAL_SECONDS;
    state.elapsedSeconds = 0;
    state.currentRoomIndex = 0;
    state.unlockedUpTo = 0;
    state.solvedRooms = new Set();
    state.savedAnswers = {};
    state.hintsRevealed = {};
    state.totalHintsUsed = 0;
    state.totalAttempts = 0;
  }

  function enterGameAfterIntro() {
    window.GiroiIntroVideo.pause();
    if (introReturnToGame) {
      showScreen('game');
      renderCurrentRoom();
      startTimer();
    } else {
      showScreen('start');
    }
  }

  function openIntroVideo(goToGameAfter) {
    introReturnToGame = goToGameAfter;
    btnIntroSkip.textContent = goToGameAfter ? 'Començar la Missió →' : 'Tornar a l\'inici →';
    showScreen('intro');
    window.GiroiIntroVideo.init(introCanvas, {
      onProgress(sec, total) {
        introTimeLabel.textContent = `${formatTime(Math.floor(sec))} / ${formatTime(total)}`;
      },
      onFinish() {
        btnIntroPlay.textContent = '▶ Tornar a veure';
      }
    });
    btnIntroPlay.textContent = '⏸ Pausar';
    window.GiroiIntroVideo.restart();
  }

  btnWatchIntro.addEventListener('click', () => {
    openIntroVideo(false);
  });

  btnIntroPlay.addEventListener('click', () => {
    if (window.GiroiIntroVideo.isPlaying()) {
      window.GiroiIntroVideo.pause();
      btnIntroPlay.textContent = '▶ Reprendre';
    } else {
      window.GiroiIntroVideo.play();
      btnIntroPlay.textContent = '⏸ Pausar';
    }
  });

  btnIntroRestart.addEventListener('click', () => {
    btnIntroPlay.textContent = '⏸ Pausar';
    window.GiroiIntroVideo.restart();
  });

  btnIntroSkip.addEventListener('click', () => {
    enterGameAfterIntro();
  });

  btnIntroDownload.addEventListener('click', () => {
    btnIntroDownload.disabled = true;
    btnIntroDownload.textContent = 'Gravant vídeo (24s)...';
    window.GiroiIntroVideo.downloadWebm(() => {
      btnIntroDownload.disabled = false;
      btnIntroDownload.textContent = '⬇ Descarregar Vídeo (.webm)';
    });
  });

  startForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = teamInput.value.trim();
    if (!name) return;

    resetGame();
    state.teamName = name;
    state.timerEnabled = timerCheckbox.checked;
    hudTeam.textContent = `Equip: ${state.teamName}`;

    if (introCheckbox && introCheckbox.checked) {
      openIntroVideo(true);
    } else {
      showScreen('game');
      renderCurrentRoom();
      startTimer();
    }
  });

  btnSound.addEventListener('click', () => {
    const isOn = SoundFX.toggle();
    btnSound.textContent = isOn ? '🔊' : '🔇';
  });

  btnHome.addEventListener('click', () => {
    stopTimer();
    showScreen('start');
  });

  btnPrintDiploma.addEventListener('click', () => {
    window.print();
  });

  btnPlayAgain.addEventListener('click', () => {
    resetGame();
    showScreen('start');
  });

  // Guia Docent
  btnTeacherMode.addEventListener('click', () => {
    teacherModal.classList.remove('hidden');
  });

  btnCloseModal.addEventListener('click', () => {
    teacherModal.classList.add('hidden');
  });

  teacherModal.addEventListener('click', (e) => {
    if (e.target === teacherModal) {
      teacherModal.classList.add('hidden');
    }
  });

  btnUnlockTeacher.addEventListener('click', () => {
    if (teacherPinInput.value.trim().toUpperCase() === 'GIROI6') {
      teacherPinGate.classList.add('hidden');
      teacherPinError.classList.add('hidden');
      teacherSolutionsList.innerHTML = ROOMS.map(
        (r) => `
        <div class="teacher-item">
          <strong>${r.title} (${r.subject})</strong><br/>
          <small>${r.curriculumTag}</small><br/>
          <span><strong>Solució:</strong> ${r.solutionSummary}</span>
        </div>
      `
      ).join('');
      teacherSolutions.classList.remove('hidden');
    } else {
      teacherPinError.classList.remove('hidden');
    }
  });

  if (btnTeacherPdf) {
    btnTeacherPdf.addEventListener('click', () => {
      document.body.classList.add('printing-teacher');
      window.print();
      setTimeout(() => {
        document.body.classList.remove('printing-teacher');
      }, 500);
    });
  }
})();
