"use strict";

(function () {
  var storageKey = "samra-secret-world-progress-v1";
  var legacyStorageKey = "samra-mystery-box-progress-v1";
  var levelList = [
    { id: 1, title: "The Mystery Mansion", icon: "🏰", badge: "FIRST DISCOVERY" },
    { id: 2, title: "The Secret Garden", icon: "🌿", badge: "SHARP EYES" },
    { id: 3, title: "The Scrapbook Studio", icon: "📖", badge: "SCRAPBOOK ARTIST" },
    { id: 4, title: "The Cyber Escape", icon: "🔐", badge: "CYBER DETECTIVE" },
    { id: 5, title: "The Final Treasure", icon: "🗝️", badge: "SECRET WORLD EXPLORER" }
  ];
  var boxContents = [
    { id: "meet-samra", title: "MEET SAMRA", text: "Hi! I'm Samra Mahmudova. I'm a calm person who enjoys the little things in life.", icon: "✦", x: 13, y: 61 },
    { id: "my-university", title: "MY UNIVERSITY", text: "I'm studying Computer Science at ADA University.", icon: "▤", x: 33, y: 40 },
    { id: "music-time", title: "MUSIC TIME", text: "Listening to music is one of my favorite hobbies. My music taste? No particular limits — anything goes!", icon: "♫", x: 50, y: 70 },
    { id: "happy-place", title: "MY FAVORITE THINGS", text: "Food, shopping, and looking at myself are among my favorite things. My favorite food choice is McDonald's.", icon: "♡", x: 74, y: 62 },
    { id: "three-moods", title: "MY THREE MOODS", text: "Calm, angry, hungry.", icon: "☻", x: 88, y: 39 },
    { id: "tech-world", title: "MY TECH INTEREST", text: "Cybersecurity is the field of Computer Science that interests me.", icon: "⌑", x: 61, y: 38 },
    { id: "happy-things", title: "WHAT MAKES ME HAPPY?", text: "Food and shopping. Sometimes happiness really is that simple.", icon: "♡", x: 36, y: 76 },
    { id: "motivation", title: "MY MOTIVATION", text: "My dreams motivate me to keep moving forward.", icon: "✧", x: 17, y: 31 }
  ];
  var gardenObjects = [
    { id: "music-note", title: "Music note", icon: "♫", x: 18, y: 28, fact: "Listening to music is one of Samra's favorite hobbies.", hint: "Look among the leaves near the garden arch." },
    { id: "burger", title: "Burger", icon: "🍔", x: 37, y: 73, fact: "McDonald's is one of Samra's favorite food choices.", hint: "A tasty keepsake is close to the stone path." },
    { id: "shopping-bag", title: "Shopping bag", icon: "🛍️", x: 78, y: 55, fact: "Shopping is one of Samra's favorite things.", hint: "Look around the flowering rosebush." },
    { id: "mirror", title: "Mirror", icon: "🪞", x: 87, y: 28, fact: "Looking at herself is one of Samra's favorite things.", hint: "A glint is hiding beside the garden gate." },
    { id: "laptop", title: "Laptop", icon: "💻", x: 57, y: 79, fact: "Samra studies Computer Science at ADA University.", hint: "Check near the low garden bench." },
    { id: "lock", title: "Lock", icon: "🔒", x: 67, y: 26, fact: "Cybersecurity is the area of Computer Science that interests Samra.", hint: "A tiny lock is nestled near the old tree." },
    { id: "star", title: "Star", icon: "✦", x: 12, y: 73, fact: "Samra's dreams motivate her to keep moving forward.", hint: "Look close to the little pond." },
    { id: "gift-box", title: "Gift box", icon: "🎁", x: 45, y: 31, fact: "Samra Mahmudova is a calm person who enjoys the little things in life.", hint: "A present is waiting beneath the flowering arch." }
  ];
  var scrapbookStickers = [
    { id: "music", title: "Music notes", icon: "♫ ♪", fact: "Listening to music is one of Samra's favorite hobbies." },
    { id: "food", title: "Burger and fries", icon: "🍔 🍟", fact: "Food is one of Samra's favorite things, especially McDonald's." },
    { id: "shopping", title: "Shopping bags", icon: "🛍️", fact: "Shopping is one of Samra's favorite things." },
    { id: "mirror", title: "Mirror", icon: "🪞", fact: "Looking at herself is one of Samra's favorite things." },
    { id: "cybersecurity", title: "Laptop and lock", icon: "💻 🔒", fact: "Cybersecurity is the area of Computer Science that interests Samra." },
    { id: "study", title: "Books and graduation cap", icon: "📚 🎓", fact: "Samra studies Computer Science at ADA University." },
    { id: "dreams", title: "Dream stars", icon: "✦ ✧ ✨", fact: "Samra's dreams motivate her to keep moving forward." }
  ];
  var lockClues = [
    { id: "bookshelf", title: "The book alcove", position: "FIRST SYMBOL", instruction: "Three books are stacked beside the old terminal.", icons: ["📕", "📗", "📘"], x: 18, y: 36 },
    { id: "window-stars", title: "The star window", position: "SECOND SYMBOL", instruction: "Five stars glow above the locked door.", icons: ["✦", "✦", "✦", "✦", "✦"], x: 48, y: 24 },
    { id: "keepsake-keys", title: "The key rack", position: "THIRD SYMBOL", instruction: "Two keys hang beneath the signal lamp.", icons: ["🗝️", "🗝️"], x: 79, y: 40 }
  ];
  var lockCode = [3, 5, 2];
  var finalCombination = ["study", "music", "lock"];
  var combinationOptions = [
    { id: "study", name: "Study", icon: "📚" },
    { id: "music", name: "Music", icon: "♫" },
    { id: "lock", name: "Cybersecurity", icon: "🔒" },
    { id: "mirror", name: "Mirror", icon: "🪞" },
    { id: "star", name: "Dreams", icon: "✦" }
  ];
  var badgeCatalog = levelList.map(function (level, index) {
    return { id: index + 1, name: level.badge, icon: level.icon };
  });
  var audioContext = null;
  var storageAvailable = true;
  var storageMessage = "";
  var gameState;
  var activeView = "map";
  var pausedView = "map";
  var currentWorldStage = 0;
  var heldDirection = "";
  var moveTarget = null;
  var movementTimer = null;
  var positionNeedsSave = false;
  var scrapbookDrag = null;
  var suppressStickerClick = false;
  var selectedSticker = "";
  var lockFeedback = "";

  var introScreen = document.getElementById("intro-screen");
  var profileScreen = document.getElementById("profile-screen");
  var adventureScreen = document.getElementById("adventure-screen");
  var victoryScreen = document.getElementById("victory-screen");
  var mapScreen = document.getElementById("map-screen");
  var stageScreen = document.getElementById("stage-screen");
  var pausePanel = document.getElementById("pause-panel");
  var introCharacter = document.getElementById("intro-character");
  var startButton = document.getElementById("start-adventure");
  var freshButton = document.getElementById("start-fresh");
  var saveNote = document.getElementById("save-note");
  var soundToggle = document.getElementById("sound-toggle");
  var soundLabel = document.getElementById("sound-label");
  var scoreValue = document.getElementById("score-value");
  var stageValue = document.getElementById("level-value");
  var stageTitle = document.getElementById("level-title");
  var clueCount = document.getElementById("clue-count");
  var progressLabel = document.getElementById("progress-label");
  var progressTrack = document.getElementById("progress-track");
  var progressFill = document.getElementById("progress-fill");
  var stageMap = document.getElementById("stage-map");
  var achievementStrip = document.getElementById("achievement-strip");
  var clueList = document.getElementById("clue-list");
  var journalClueCount = document.getElementById("journal-clue-count");
  var stageContent = document.getElementById("stage-content");
  var pauseButton = document.getElementById("pause-game");
  var liveMessage = document.getElementById("game-live-message");

  function defaultState() {
    return {
      version: 2,
      avatar: "star",
      score: 0,
      currentStage: 1,
      openedBoxes: [],
      foundObjects: [],
      hintsUsed: 0,
      hintedObject: "",
      lastFoundObject: "",
      playerPositions: { 1: { x: 50, y: 82 }, 2: { x: 50, y: 86 }, 4: { x: 50, y: 83 } },
      placedStickers: [],
      stickerPositions: {},
      stickerRotations: {},
      lastPlacedSticker: "",
      foundLockClues: [],
      lockDigits: [0, 0, 0],
      lockUnlocked: false,
      finalDials: [0, 0, 0],
      finalComplete: false,
      achievements: [],
      completedStages: [],
      clues: [],
      scored: {},
      sound: true
    };
  }

  function safeNumber(value, minimum, maximum, fallback) {
    var number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.max(minimum, Math.min(maximum, Math.floor(number)));
  }

  function uniqueValues(value, allowed) {
    if (!Array.isArray(value)) return [];
    return value.filter(function (item, index, list) {
      return allowed.indexOf(item) !== -1 && list.indexOf(item) === index;
    });
  }

  function clueIsKnown(id) {
    return boxContents.some(function (box) { return id === "box:" + box.id; }) ||
      gardenObjects.some(function (item) { return id === "object:" + item.id; }) ||
      scrapbookStickers.some(function (sticker) { return id === "sticker:" + sticker.id; }) ||
      lockClues.some(function (clue) { return id === "lock-clue:" + clue.id; }) ||
      id === "final-treasure";
  }

  function normalizeState(raw) {
    var restored = defaultState();
    if (!raw || (raw.version !== 1 && raw.version !== 2)) return restored;
    restored.avatar = ["star", "explorer", "cat"].indexOf(raw.avatar) !== -1 ? raw.avatar : "star";
    restored.score = safeNumber(raw.score, 0, 1000000, 0);
    restored.openedBoxes = uniqueValues(raw.openedBoxes, boxContents.map(function (box) { return box.id; }));
    restored.foundObjects = uniqueValues(raw.foundObjects, gardenObjects.map(function (item) { return item.id; }));
    restored.hintsUsed = safeNumber(raw.hintsUsed, 0, 3, 0);
    restored.hintedObject = gardenObjects.some(function (item) {
      return item.id === raw.hintedObject && restored.foundObjects.indexOf(item.id) === -1;
    }) ? raw.hintedObject : "";
    restored.lastFoundObject = gardenObjects.some(function (item) {
      return item.id === raw.lastFoundObject && restored.foundObjects.indexOf(item.id) !== -1;
    }) ? raw.lastFoundObject : "";
    if (raw.playerPositions && typeof raw.playerPositions === "object") {
      [1, 2, 4].forEach(function (id) {
        var savedPosition = raw.playerPositions[id];
        if (savedPosition) {
          restored.playerPositions[id] = {
            x: Math.max(5, Math.min(95, Number(savedPosition.x) || 50)),
            y: Math.max(13, Math.min(87, Number(savedPosition.y) || 80))
          };
        }
      });
    }
    restored.placedStickers = uniqueValues(raw.placedStickers, scrapbookStickers.map(function (item) { return item.id; }));
    restored.lastPlacedSticker = scrapbookStickers.some(function (item) {
      return item.id === raw.lastPlacedSticker && restored.placedStickers.indexOf(item.id) !== -1;
    }) ? raw.lastPlacedSticker : (restored.placedStickers[restored.placedStickers.length - 1] || "");
    restored.stickerPositions = {};
    restored.stickerRotations = {};
    restored.placedStickers.forEach(function (id) {
      var position = raw.stickerPositions && raw.stickerPositions[id];
      var x = Number(position && position.x);
      var y = Number(position && position.y);
      if (Number.isFinite(x) && Number.isFinite(y)) {
        restored.stickerPositions[id] = { x: Math.max(8, Math.min(92, x)), y: Math.max(16, Math.min(86, y)) };
      }
      restored.stickerRotations[id] = safeNumber(raw.stickerRotations && raw.stickerRotations[id], -180, 180, 0);
    });
    restored.foundLockClues = uniqueValues(raw.foundLockClues, lockClues.map(function (clue) { return clue.id; }));
    restored.lockDigits = [0, 1, 2].map(function (index) {
      return safeNumber(raw.lockDigits && raw.lockDigits[index], 0, 9, 0);
    });
    restored.lockUnlocked = raw.lockUnlocked === true &&
      restored.foundLockClues.length === lockClues.length &&
      restored.lockDigits.every(function (digit, index) { return digit === lockCode[index]; });
    restored.finalDials = [0, 1, 2].map(function (index) {
      return safeNumber(raw.finalDials && raw.finalDials[index], 0, combinationOptions.length - 1, 0);
    });
    restored.finalComplete = raw.finalComplete === true &&
      restored.finalDials.every(function (dial, index) { return combinationOptions[dial].id === finalCombination[index]; });
    restored.sound = raw.sound !== false;
    if (raw.scored && typeof raw.scored === "object" && !Array.isArray(raw.scored)) {
      Object.keys(raw.scored).forEach(function (key) {
        if (raw.scored[key] === true) restored.scored[key] = true;
      });
    }
    restored.completedStages = [
      restored.openedBoxes.length === boxContents.length,
      restored.foundObjects.length === gardenObjects.length,
      restored.placedStickers.length === scrapbookStickers.length,
      restored.lockUnlocked,
      restored.finalComplete
    ].reduce(function (completed, condition, index) {
      if (condition && completed.length === index) completed.push(index + 1);
      return completed;
    }, []);
    if (restored.finalComplete && restored.completedStages.length < 4) {
      restored.finalComplete = false;
      restored.completedStages = restored.completedStages.filter(function (id) { return id !== 5; });
    }
    restored.achievements = restored.completedStages.slice();
    var oldStage = safeNumber(raw.currentStage, 1, 6, 1);
    restored.currentStage = Math.max(1, Math.min(5, oldStage === 6 ? 5 : oldStage));
    if (Array.isArray(raw.clues)) {
      restored.clues = uniqueValues(raw.clues.filter(clueIsKnown), raw.clues);
    }
    restored.openedBoxes.forEach(function (id) { ensureClue(restored, "box:" + id); });
    restored.foundObjects.forEach(function (id) { ensureClue(restored, "object:" + id); });
    restored.placedStickers.forEach(function (id) { ensureClue(restored, "sticker:" + id); });
    restored.foundLockClues.forEach(function (id) { ensureClue(restored, "lock-clue:" + id); });
    if (restored.finalComplete) ensureClue(restored, "final-treasure");
    return restored;
  }

  function ensureClue(state, id) {
    if (state.clues.indexOf(id) === -1) state.clues.push(id);
  }

  function loadLegacyState() {
    try {
      var saved = window.localStorage.getItem(legacyStorageKey);
      if (!saved) return defaultState();
      var legacy = JSON.parse(saved);
      if (!legacy || legacy.version !== 1) return defaultState();
      var migrated = defaultState();
      migrated.avatar = ["star", "explorer", "cat"].indexOf(legacy.avatar) !== -1 ? legacy.avatar : "star";
      migrated.score = safeNumber(legacy.score, 0, 1000000, 0);
      migrated.sound = legacy.sound !== false;
      var oldGroups = [[0], [1, 2], [3, 4], [5], [6, 7]];
      var revealedThrough = safeNumber(legacy.revealedThrough, 0, 5, 0);
      oldGroups.slice(0, revealedThrough).forEach(function (group) {
        group.forEach(function (boxIndex) {
          var id = boxContents[boxIndex].id;
          migrated.openedBoxes.push(id);
          ensureClue(migrated, "box:" + id);
        });
      });
      return migrated;
    } catch (error) {
      storageMessage = "Your previous save could not be read. You can still start a new adventure.";
      return defaultState();
    }
  }

  function loadState() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      return saved ? normalizeState(JSON.parse(saved)) : loadLegacyState();
    } catch (error) {
      storageAvailable = false;
      storageMessage = "Saved progress is unavailable in this browser. You can still play.";
      return defaultState();
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      gameState.version = 2;
      window.localStorage.setItem(storageKey, JSON.stringify(gameState));
    } catch (error) {
      storageAvailable = false;
      storageMessage = "Progress could not be saved in this browser. You can still play.";
      updateSaveNote();
      announce(storageMessage);
    }
  }

  function announce(message) {
    liveMessage.textContent = "";
    window.setTimeout(function () { liveMessage.textContent = message; }, 20);
  }

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
  }

  function updateSaveNote() {
    saveNote.textContent = storageMessage;
  }

  function portraitMarkup(avatar) {
    if (avatar === "explorer") {
      return '<svg viewBox="0 0 100 100" focusable="false"><path d="M25 92q2-22 25-22t25 22" fill="#b85d6d"/><path d="M28 42q0-26 22-26t22 26v14q-1 20-22 21-21-1-22-21z" fill="#eaa2a5" stroke="#9b5361" stroke-width="2.5"/><path d="M22 39q2-22 28-23 23 0 28 17l-15-5-27 4z" fill="#762f3c" stroke="#54212d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="42" cy="52" r="2.5" fill="#54333a"/><circle cx="59" cy="52" r="2.5" fill="#54333a"/><path d="M45 62q6 5 12 0" fill="none" stroke="#54333a" stroke-width="2" stroke-linecap="round"/></svg>';
    }
    if (avatar === "cat") {
      return '<svg viewBox="0 0 100 100" focusable="false"><path d="m24 37 2-23 21 17q4-1 7 0l20-17 3 24q7 9 5 26-4 23-32 24-28-1-32-24-2-15 6-27z" fill="#e9b9b2" stroke="#8d5260" stroke-width="2.5" stroke-linejoin="round"/><path d="m32 25 12 10-17 2zM69 25 56 35l18 2z" fill="#bd7883"/><ellipse cx="39" cy="53" rx="3" ry="4" fill="#54333a"/><ellipse cx="62" cy="53" rx="3" ry="4" fill="#54333a"/><path d="m47 61 4-3 4 3-4 4zM51 65q-4 6-9 2m9-2q4 6 9 2" fill="none" stroke="#8d5260" stroke-width="1.7" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 100 100" focusable="false"><path d="m50 7 12 27 29 3-22 20 7 29-26-15-26 15 7-29L9 37l29-3z" fill="#d2a554" stroke="#9e7438" stroke-width="2.5" stroke-linejoin="round"/><circle cx="42" cy="48" r="2.4" fill="#54333a"/><circle cx="58" cy="48" r="2.4" fill="#54333a"/><path d="M43 57q7 7 14 0" fill="none" stroke="#54333a" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function updateIntro() {
    document.querySelectorAll(".avatar-option").forEach(function (button) {
      var selected = button.dataset.avatar === gameState.avatar;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    introCharacter.innerHTML = portraitMarkup(gameState.avatar);
    var hasProgress = gameState.score > 0 || gameState.openedBoxes.length > 0 ||
      gameState.completedStages.length > 0 || gameState.foundObjects.length > 0 ||
      gameState.placedStickers.length > 0 || gameState.foundLockClues.length > 0;
    startButton.innerHTML = gameState.finalComplete
      ? 'VIEW FINAL TREASURE <span aria-hidden="true">↗</span>'
      : hasProgress ? 'CONTINUE EXPLORING <span aria-hidden="true">↗</span>'
        : 'START EXPLORING <span aria-hidden="true">↗</span>';
    freshButton.hidden = !hasProgress;
    updateSaveNote();
    syncSoundControl();
  }

  function syncSoundControl() {
    soundToggle.setAttribute("aria-pressed", String(gameState.sound));
    soundToggle.setAttribute("aria-label", gameState.sound ? "Sound on" : "Sound off");
    soundLabel.textContent = gameState.sound ? "Sound on" : "Sound off";
  }

  function playSound(kind) {
    if (!gameState.sound) return;
    var AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    if (!audioContext) audioContext = new AudioContextType();
    if (audioContext.state === "suspended") audioContext.resume().catch(function () {});
    var notes = kind === "success" ? [523.25, 659.25, 783.99] :
      kind === "wrong" ? [196, 174.61] : [659.25];
    notes.forEach(function (frequency, index) {
      var startAt = audioContext.currentTime + index * 0.09;
      var oscillator = audioContext.createOscillator();
      var gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.045, startAt + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + 0.21);
    });
  }

  function addClue(id) {
    ensureClue(gameState, id);
  }

  function awardPoints(key, points) {
    if (gameState.scored[key]) return;
    gameState.scored[key] = true;
    gameState.score += points;
  }

  function completeLevel(levelId, bonus) {
    if (gameState.completedStages.indexOf(levelId) !== -1) return;
    gameState.completedStages.push(levelId);
    gameState.achievements.push(levelId);
    awardPoints("level-bonus-" + levelId, bonus);
    saveState();
    updateHud();
    playSound("success");
    announce(levelList[levelId - 1].title + " complete. The next world is now open.");
  }

  function showScreen(screen) {
    introScreen.hidden = screen !== "intro";
    profileScreen.hidden = screen !== "profile";
    adventureScreen.hidden = screen !== "adventure";
    victoryScreen.hidden = screen !== "victory";
  }

  function stopMovement() {
    heldDirection = "";
    moveTarget = null;
    if (movementTimer) window.clearInterval(movementTimer);
    movementTimer = null;
    if (positionNeedsSave) {
      saveState();
      positionNeedsSave = false;
    }
    var player = stageContent.querySelector(".world-player");
    if (player) player.classList.remove("is-walking");
  }

  function showAdventure(view) {
    if (view !== "stage") stopMovement();
    showScreen("adventure");
    activeView = view;
    mapScreen.hidden = view !== "map";
    stageScreen.hidden = view !== "stage";
    pausePanel.hidden = view !== "pause";
    pauseButton.innerHTML = view === "pause"
      ? '<span aria-hidden="true">▶</span> RESUME'
      : '<span aria-hidden="true">Ⅱ</span> PAUSE';
    pauseButton.setAttribute("aria-label", view === "pause" ? "Resume adventure" : "Pause adventure");
    updateHud();
  }

  function clueDetails(id) {
    var box = boxContents.find(function (item) { return id === "box:" + item.id; });
    if (box) return { title: box.title, text: box.text, icon: box.icon };
    var object = gardenObjects.find(function (item) { return id === "object:" + item.id; });
    if (object) return { title: object.title, text: object.fact, icon: object.icon };
    var sticker = scrapbookStickers.find(function (item) { return id === "sticker:" + item.id; });
    if (sticker) return { title: sticker.title, text: sticker.fact, icon: sticker.icon.split(" ")[0] };
    var lock = lockClues.find(function (item) { return id === "lock-clue:" + item.id; });
    if (lock) return { title: lock.title, text: lock.instruction, icon: lock.icons[0] };
    if (id === "final-treasure") return { title: "THE FINAL TREASURE", text: "The study, music, and cybersecurity clues opened Samra's Secret World.", icon: "🗝️" };
    return null;
  }

  function renderClues() {
    clueCount.textContent = String(gameState.clues.length);
    journalClueCount.textContent = gameState.clues.length + (gameState.clues.length === 1 ? " CLUE" : " CLUES");
    if (!gameState.clues.length) {
      clueList.innerHTML = '<p class="clue-empty">Your first little clue is waiting inside the mansion.</p>';
      return;
    }
    clueList.innerHTML = gameState.clues.map(function (id) {
      var clue = clueDetails(id);
      return clue ? '<article class="clue-card"><span class="clue-card-icon" aria-hidden="true">' +
        clue.icon + '</span><div><h4>' + clue.title + '</h4><p>' + clue.text + "</p></div></article>" : "";
    }).join("");
  }

  function renderStageMap() {
    var positions = [
      { x: 15, y: 69 }, { x: 32, y: 31 }, { x: 53, y: 66 }, { x: 73, y: 28 }, { x: 85, y: 66 }
    ];
    var pins = levelList.map(function (level, index) {
      var complete = gameState.completedStages.indexOf(level.id) !== -1;
      var unlocked = level.id === 1 || gameState.completedStages.indexOf(level.id - 1) !== -1;
      var status = complete ? "CLEARED" : unlocked ? "OPEN" : "SEALED";
      return '<button class="stage-map-card atlas-pin' + (complete ? " is-complete" : "") +
        (!unlocked ? " is-locked" : "") + '" type="button" data-stage="' + level.id + '"' +
        (!unlocked ? " disabled" : "") + ' style="--map-x:' + positions[index].x + "%;--map-y:" + positions[index].y + "%" +
        '" aria-label="Level ' + level.id + ": " + level.title + ", " + status.toLowerCase() + '">' +
        '<span class="map-stage-number">WORLD ' + String(level.id).padStart(2, "0") + '</span>' +
        '<span class="map-stage-icon" aria-hidden="true">' + level.icon + "</span><strong>" + level.title +
        '</strong><span class="map-stage-status">' + (complete ? "✓ " : unlocked ? "↗ " : "⌑ ") + status + "</span></button>";
    }).join("");
    stageMap.innerHTML = '<div class="adventure-atlas" role="group" aria-label="Illustrated map with five connected worlds">' +
      '<svg class="atlas-route" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M115 345 C180 300 210 170 320 155 S445 320 525 330 655 180 730 145 850 250 910 335" fill="none" stroke="#fff4dd" stroke-width="23" stroke-linecap="round" stroke-dasharray="2 2"/>' +
      '<path d="M115 345 C180 300 210 170 320 155 S445 320 525 330 655 180 730 145 850 250 910 335" fill="none" stroke="#bb8e70" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 12"/></svg>' +
      '<span class="atlas-island island-one" aria-hidden="true"></span><span class="atlas-island island-two" aria-hidden="true"></span>' +
      '<span class="atlas-cloud cloud-one" aria-hidden="true">☁</span><span class="atlas-cloud cloud-two" aria-hidden="true">☁</span>' +
      '<span class="atlas-compass" aria-hidden="true">N<br>✦</span>' + pins + "</div>";
  }

  function renderAchievements() {
    achievementStrip.innerHTML = badgeCatalog.map(function (badge) {
      var unlocked = gameState.achievements.indexOf(badge.id) !== -1;
      return '<span class="achievement-chip' + (unlocked ? " is-unlocked" : "") +
        '" title="' + badge.name + '"><span class="achievement-chip-icon" aria-hidden="true">' +
        badge.icon + "</span>" + badge.name + "</span>";
    }).join("");
  }

  function updateHud() {
    scoreValue.textContent = String(gameState.score);
    var level = levelList[gameState.currentStage - 1] || levelList[0];
    stageValue.textContent = String(level.id).padStart(2, "0");
    stageTitle.textContent = level.title;
    progressLabel.textContent = gameState.completedStages.length + " OF " + levelList.length + " LEVELS";
    var percentage = Math.round(gameState.completedStages.length / levelList.length * 100);
    progressFill.style.width = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", String(percentage));
    renderStageMap();
    renderAchievements();
    renderClues();
    syncSoundControl();
  }

  function stageHeading(levelId, title, description, decoration) {
    return '<header class="stage-heading"><div><p class="eyebrow">LEVEL ' +
      String(levelId).padStart(2, "0") + " · " + levelList[levelId - 1].title.toUpperCase() +
      '</p><h2>' + title + '</h2><p class="stage-description">' + description +
      '</p></div><span class="stage-heading-art" aria-hidden="true">' + decoration + "</span></header>";
  }

  function foodIllustrationMarkup() {
    return '<div class="food-doodles" aria-label="Cute burger and fries illustrations">' +
      '<svg viewBox="0 0 100 82" role="img" aria-label="Smiling burger"><path d="M12 39c2-17 16-27 38-27s36 10 38 27z" fill="#e9bb78" stroke="#8b5747" stroke-width="3"/><ellipse cx="37" cy="27" rx="2" ry="1.4" fill="#8b5747"/><ellipse cx="52" cy="22" rx="2" ry="1.4" fill="#8b5747"/><ellipse cx="66" cy="28" rx="2" ry="1.4" fill="#8b5747"/><path d="M12 42h76l-7 9 7 6H12l7-6z" fill="#96a66f" stroke="#63724e" stroke-width="2"/><rect x="14" y="56" width="72" height="9" rx="4" fill="#8e5949"/><path d="M14 66h72c-2 8-12 11-36 11S16 74 14 66z" fill="#e9bb78" stroke="#8b5747" stroke-width="3"/></svg>' +
      '<svg viewBox="0 0 80 82" role="img" aria-label="Smiling fries"><path d="m18 22 4-17 8 2-1 18m6-2 1-19 8 1 1 19m6 1 5-18 8 2-3 19" fill="#edc365" stroke="#a9783f" stroke-width="3"/><path d="m13 26 54-1-8 49q-18 10-38 0z" fill="#b85d6d" stroke="#7b3741" stroke-width="3"/></svg></div>';
  }

  function completionMarkup(levelId, message) {
    var next = levelId < levelList.length ? levelList[levelId] : null;
    return '<section class="stage-finish" aria-live="polite"><span class="stage-finish-star" aria-hidden="true">✦</span>' +
      '<p class="eyebrow">WORLD ' + String(levelId).padStart(2, "0") + " CLEARED</p><h3>Onward, explorer.</h3><p>" +
      message + '</p><div class="stage-finish-actions">' +
      (next ? '<button class="quest-button button-primary" type="button" data-action="continue-stage">ENTER ' +
        next.title.toUpperCase() + ' <span aria-hidden="true">↗</span></button>' : "") +
      '<button class="quest-button button-quiet" type="button" data-action="back-map">WORLD MAP</button></div></section>';
  }

  function findWorldObject(stageId, id) {
    if (stageId === 1) return boxContents.find(function (item) { return item.id === id; });
    if (stageId === 2) return gardenObjects.find(function (item) { return item.id === id; });
    if (stageId === 4) return lockClues.find(function (item) { return item.id === id; });
    return null;
  }

  function worldObjects(stageId) {
    if (stageId === 1) return boxContents;
    if (stageId === 2) return gardenObjects;
    if (stageId === 4) return lockClues;
    return [];
  }

  function objectIsCollected(stageId, id) {
    if (stageId === 1) return gameState.openedBoxes.indexOf(id) !== -1;
    if (stageId === 2) return gameState.foundObjects.indexOf(id) !== -1;
    if (stageId === 4) return gameState.foundLockClues.indexOf(id) !== -1;
    return false;
  }

  function renderWorldObjects(stageId) {
    return worldObjects(stageId).map(function (item, index) {
      var found = objectIsCollected(stageId, item.id);
      var hidden = stageId === 2 && !found;
      var icon = found ? "✓" : (stageId === 4 ? item.icons.join("") : item.icon);
      return '<button class="world-object' + (found ? " is-found" : "") +
        (hidden ? " is-hidden-object" : "") + (moveTarget === item.id ? " is-targeted" : "") +
        '" type="button" data-world-object="' + item.id + '" style="--object-x:' + item.x + "%;--object-y:" + item.y +
        '%;--object-delay:' + index * 80 + 'ms" aria-label="' +
        (found ? item.title + ", discovered" : (hidden ? "Search for a hidden keepsake" : "Approach " + item.title)) +
        '"' + (found ? " disabled" : "") + '><span class="world-object-art" aria-hidden="true">' + icon +
        '</span><span class="world-object-caption">' + (found ? "FOUND" : (stageId === 2 ? "HIDDEN KEEPSAKE" : item.title)) +
        "</span></button>";
    }).join("");
  }

  function worldScenery(stageId) {
    if (stageId === 1) {
      return '<div class="mansion-window"><span>✦</span><span>✧</span><i></i></div><div class="mansion-arch"></div>' +
        '<div class="mansion-fireplace"><span>♨</span></div><div class="mansion-shelf"><i></i><i></i><i></i><i></i></div>' +
        '<div class="mansion-cabinet"></div><div class="mansion-rug"></div><div class="mansion-plant">✿</div>' +
        '<span class="scene-spark spark-one">✦</span><span class="scene-spark spark-two">✧</span>';
    }
    if (stageId === 2) {
      return '<div class="garden-sun"></div><div class="garden-arch"><i></i></div><div class="garden-tree tree-left">✿</div>' +
        '<div class="garden-tree tree-right">✿</div><div class="garden-path"></div><div class="garden-pond"><span>✧</span></div>' +
        '<div class="garden-bench"></div><span class="butterfly butterfly-one">🦋</span><span class="butterfly butterfly-two">🦋</span>' +
        '<span class="garden-flower flower-one">✿</span><span class="garden-flower flower-two">✿</span>' +
        '<span class="garden-flower flower-three">✿</span><span class="garden-firefly firefly-one">✦</span><span class="garden-firefly firefly-two">✧</span>';
    }
    return '<div class="cyber-window"><span>◈</span><span>✦</span><span>⌘</span></div><div class="cyber-door"><i></i></div>' +
      '<div class="cyber-console"></div><div class="cyber-cable cable-one"></div><div class="cyber-cable cable-two"></div>' +
      '<span class="cyber-particle particle-one">01</span><span class="cyber-particle particle-two">10</span>';
  }

  function renderWorld(stageId, progress, total, completed, description) {
    currentWorldStage = stageId;
    var theme = stageId === 1 ? "mansion" : stageId === 2 ? "garden" : "cyber";
    var position = gameState.playerPositions[stageId] || { x: 50, y: 82 };
    var hint = stageId === 2
      ? (gameState.hintedObject ? gardenObjects.find(function (item) { return item.id === gameState.hintedObject; }).hint :
        "Eight keepsakes are hidden among the garden details. Click one to walk over and investigate.")
      : stageId === 1 ? "Move with WASD or the arrow keys. Click a keepsake to walk over and open it." :
        "Walk around the room, inspect each symbol, then turn the lock dials.";
    var meter = '<div class="world-progress-line"><span>' + (stageId === 1 ? "MANSION SECRETS" : stageId === 2 ? "GARDEN KEEPSAKES" : "SYMBOLS DISCOVERED") +
      '</span><strong>' + progress + " / " + total + "</strong></div>";
    var character = '<div class="world-player' + (gameState.avatar === "cat" ? " player-cat" : "") +
      '" data-world-player style="--player-x:' + position.x + "%;--player-y:" + position.y +
      '%" aria-label="Your explorer"><span class="player-shadow"></span><span class="player-sprite">' +
      portraitMarkup(gameState.avatar) + '</span><span class="player-glint">✦</span></div>';
    var found = currentFoundArray(stageId);
    var latest = found.length ? findWorldObject(stageId, found[found.length - 1]) : null;
    var discoveryText = latest
      ? (stageId === 1 ? latest.text : stageId === 2 ? latest.fact : latest.instruction)
      : "Discoveries from this room will be added to your pocket journal.";
    var controls = '<div class="adventure-controls"><div class="virtual-pad" role="group" aria-label="Move your explorer">' +
      '<button type="button" data-move="up" aria-label="Move up">↑</button><button type="button" data-move="left" aria-label="Move left">←</button>' +
      '<button type="button" data-move="down" aria-label="Move down">↓</button><button type="button" data-move="right" aria-label="Move right">→</button></div>' +
      '<div class="world-control-copy"><strong>MOVE</strong><span>WASD / ARROWS</span></div>' +
      '<button class="quest-button button-primary interact-button" type="button" data-action="interact">✧ INSPECT NEARBY</button></div>';
    stageContent.innerHTML = stageHeading(stageId, stageId === 1 ? "A mansion full of unopened secrets" :
      stageId === 2 ? "Follow the path through the secret garden" : "Find the signal and escape the room", description, stageId === 1 ? "🏰" : stageId === 2 ? "🌿" : "🔐") +
      meter + '<p class="world-instruction" data-world-message aria-live="polite">' + hint + "</p>" +
      '<div class="world-frame scene-' + theme + '" data-world-frame>' + worldScenery(stageId) +
      renderWorldObjects(stageId) + character + '<span class="world-location-label">' +
      (stageId === 1 ? "THE MYSTERY MANSION" : stageId === 2 ? "THE SECRET GARDEN" : "THE CYBER ESCAPE") +
      "</span></div>" + controls +
      '<p class="world-discovery" data-world-discovery><strong>' +
      (latest ? latest.title + " discovered." : "A little mystery.") + "</strong> " + discoveryText + "</p>" +
      (completed ? completionMarkup(stageId, stageId === 1 ? "Every mansion box is open. The garden gate is waiting." :
        stageId === 2 ? "Every hidden keepsake is found. The scrapbook studio is yours." :
          "The digital door has opened. The final treasure lies beyond it.") : "");
  }

  function renderMansion() {
    renderWorld(1, gameState.openedBoxes.length, boxContents.length,
      gameState.completedStages.indexOf(1) !== -1,
      "Walk through the mansion and get close to each of the eight keepsake boxes. Every box reveals a real detail about Samra.");
  }

  function renderGarden() {
    var last = gardenObjects.find(function (item) { return item.id === gameState.lastFoundObject; });
    renderWorld(2, gameState.foundObjects.length, gardenObjects.length,
      gameState.completedStages.indexOf(2) !== -1,
      "A quiet garden hides eight personal keepsakes. Explore the scene, approach a glimmer, and investigate it to discover what it means.");
    var hintButton = '<div class="garden-tools"><button class="quest-button button-outline hint-button" type="button" data-action="garden-hint"' +
      (gameState.hintsUsed >= 3 || gameState.foundObjects.length === gardenObjects.length ? " disabled" : "") +
      '>REVEAL A GENTLE HINT · ' + (3 - gameState.hintsUsed) + " LEFT</button><p class=\"garden-discovery\">" +
      (last ? "Each found keepsake joins your journal." : "The garden path is yours to explore.") + "</p></div>";
    stageContent.insertAdjacentHTML("beforeend", hintButton);
  }

  function defaultStickerPosition(index) {
    var positions = [
      { x: 17, y: 29 }, { x: 48, y: 27 }, { x: 77, y: 31 }, { x: 26, y: 57 },
      { x: 69, y: 58 }, { x: 43, y: 78 }, { x: 81, y: 78 }
    ];
    return positions[index] || { x: 50, y: 50 };
  }

  function renderScrapbook() {
    var latest = scrapbookStickers.find(function (sticker) { return sticker.id === gameState.lastPlacedSticker; });
    var placed = gameState.placedStickers.map(function (id, index) {
      var sticker = scrapbookStickers.find(function (item) { return item.id === id; });
      var position = gameState.stickerPositions[id] || defaultStickerPosition(index);
      var rotation = gameState.stickerRotations[id] || 0;
      return '<button class="placed-sticker' + (selectedSticker === id ? " is-selected" : "") +
        '" type="button" data-placed-sticker="' + id + '" style="left:' + position.x + "%;top:" + position.y +
        "%;--sticker-rotation:" + rotation + 'deg" aria-label="Select or move ' + sticker.title +
        ' sticker. Use arrow keys to arrange it."><span aria-hidden="true">' + sticker.icon + "</span></button>";
    }).join("");
    var available = scrapbookStickers.filter(function (sticker) {
      return gameState.placedStickers.indexOf(sticker.id) === -1;
    }).map(function (sticker) {
      return '<button class="scrapbook-sticker" type="button" data-sticker="' + sticker.id +
        '" aria-label="Place ' + sticker.title + ' sticker"><span aria-hidden="true">' + sticker.icon +
        "</span><strong>" + sticker.title + "</strong></button>";
    }).join("");
    stageContent.innerHTML = stageHeading(3, "Make a page from little things", "Place, drag, and rotate illustrated stickers to make a page that feels like Samra's world. There is no wrong arrangement.", "✿") +
      '<div class="scrapbook-progress"><span>STICKERS PLACED</span><strong>' + gameState.placedStickers.length +
      " / " + scrapbookStickers.length + '</strong><button class="quest-button button-outline rotate-button" type="button" data-action="rotate-sticker"' +
      (selectedSticker ? "" : " disabled") + '>↻ ROTATE SELECTED</button></div>' +
      '<div class="studio-room"><span class="studio-window" aria-hidden="true">✦　✧</span><span class="studio-plant" aria-hidden="true">✿</span>' +
      '<aside class="scrapbook-tray" aria-label="Sticker collection"><p class="eyebrow">THE STICKER DRAWER</p><div class="scrapbook-sticker-list">' +
      (available || '<p class="scrapbook-all-placed">Every keepsake is on the page.</p>') + "</div></aside>" +
      '<div class="scrapbook-canvas" id="scrapbook-canvas" role="region" aria-label="Samra’s scrapbook page">' +
      '<span class="scrapbook-page-label">SAMRA’S LITTLE WORLD</span><span class="scrapbook-page-flower" aria-hidden="true">✿</span>' +
      placed + '<span class="scrapbook-page-note" aria-hidden="true">made of little things</span></div></div>' +
      '<p class="scrapbook-fact" id="scrapbook-fact" role="status" aria-live="polite">' +
      (latest ? "<strong>" + latest.title + ":</strong> " + latest.fact : "Choose any sticker to begin your page.") + "</p>" +
      (gameState.completedStages.indexOf(3) !== -1
        ? completionMarkup(3, "All seven keepsakes are placed. The cyber escape is now open.") : "");
  }

  function renderCyberLock() {
    if (gameState.lockUnlocked) {
      stageContent.innerHTML = stageHeading(4, "The signal door is open", "The three environmental symbols lined up to release the fictional digital lock.", "🔓") +
        '<div class="cyber-door-open"><span>✧</span><strong>ACCESS GRANTED</strong><p>A new path glows beyond the door.</p></div>' +
        completionMarkup(4, "The clues unlocked the signal door. The final treasure chamber awaits.");
      return;
    }
    var ready = gameState.foundLockClues.length === lockClues.length;
    var dials = gameState.lockDigits.map(function (digit, index) {
      return '<div class="lock-dial"><button class="dial-turn" type="button" data-lock-dial="' + index +
        '" data-delta="-1" aria-label="Lower the dial for symbol ' + (index + 1) + '"' +
        (!ready ? " disabled" : "") + '>−</button><output aria-label="Symbol ' + (index + 1) + ' dial digit">' +
        digit + '</output><button class="dial-turn" type="button" data-lock-dial="' + index +
        '" data-delta="1" aria-label="Raise the dial for symbol ' + (index + 1) + '"' +
        (!ready ? " disabled" : "") + '>+</button></div>';
    }).join("");
    renderWorld(4, gameState.foundLockClues.length, lockClues.length, false,
      "Explore three illuminated symbols in the room. Their shapes reveal the fictional combination; no password or personal information is needed.");
    stageContent.insertAdjacentHTML("beforeend", '<div class="combination-lock cyber-lock-console"><p class="eyebrow">ENVIRONMENTAL SYMBOL LOCK</p>' +
      '<div class="lock-clue-progress"><span>SYMBOLS LINKED</span><strong>' + gameState.foundLockClues.length + " / 3</strong></div>" +
      '<div class="lock-dials">' + dials + '</div><button class="quest-button button-primary lock-submit" type="button" data-action="unlock-cyber-lock"' +
      (ready ? "" : " disabled") + '>CONNECT SYMBOLS <span aria-hidden="true">↗</span></button>' +
      '<p class="activity-feedback" data-lock-feedback aria-live="polite">' +
      (lockFeedback || (ready ? "The room’s three symbols are in your journal. Set their matching counts." : "Approach each wall symbol to light it up.")) +
      "</p></div>");
  }

  function renderFinalTreasure() {
    if (gameState.finalComplete) {
      renderVictory();
      return;
    }
    var labels = ["STUDY", "HOBBY", "TECH INTEREST"];
    var dials = gameState.finalDials.map(function (index, dialIndex) {
      var option = combinationOptions[index];
      return '<div class="final-dial"><span class="final-dial-label">' + labels[dialIndex] +
        '</span><button class="dial-turn" type="button" data-final-dial="' + dialIndex +
        '" data-delta="-1" aria-label="Turn the ' + labels[dialIndex].toLowerCase() + ' wheel backward">−</button>' +
        '<div class="final-dial-window"><span aria-hidden="true">' + option.icon + '</span><small>' +
        option.name + '</small></div><button class="dial-turn" type="button" data-final-dial="' + dialIndex +
        '" data-delta="1" aria-label="Turn the ' + labels[dialIndex].toLowerCase() + ' wheel forward">+</button></div>';
    }).join("");
    stageContent.innerHTML = stageHeading(5, "A final lock, made from your clues", "Bring the study, hobby, and technology symbols together in that order. Your pocket journal has everything you need.", "🗝️") +
      '<div class="treasure-room"><div class="treasure-moon"></div><div class="treasure-arch"><span>✦</span></div>' +
      '<div class="treasure-chest" aria-hidden="true">🎁</div><div class="treasure-floor"></div></div>' +
      '<div class="final-puzzle"><p class="eyebrow">THE LAST COMBINATION</p><div class="final-dials">' + dials +
      '</div><p class="activity-feedback" data-final-feedback aria-live="polite">A little knowledge from every world becomes the key.</p>' +
      '<button class="quest-button button-primary" type="button" data-action="open-final-treasure">OPEN THE TREASURE <span aria-hidden="true">↗</span></button>' +
      '<button class="quest-button button-quiet" type="button" data-action="clear-final-dials">RESET THE WHEELS</button></div>';
  }

  function renderStage(levelId, focus) {
    if (levelId < 1 || levelId > levelList.length) return;
    if (levelId > 1 && gameState.completedStages.indexOf(levelId - 1) === -1) {
      showAdventure("map");
      announce("Clear the previous world to unlock this part of the map.");
      return;
    }
    stopMovement();
    gameState.currentStage = levelId;
    selectedSticker = "";
    saveState();
    showAdventure("stage");
    if (levelId === 1) renderMansion();
    else if (levelId === 2) renderGarden();
    else if (levelId === 3) renderScrapbook();
    else if (levelId === 4) renderCyberLock();
    else renderFinalTreasure();
    if (focus !== false) stageContent.focus();
  }

  function nextLevel() {
    var current = gameState.currentStage;
    if (gameState.completedStages.indexOf(current) === -1 || current >= levelList.length) return;
    renderStage(current + 1);
    scrollToTop();
  }

  function currentFoundArray(stageId) {
    if (stageId === 1) return gameState.openedBoxes;
    if (stageId === 2) return gameState.foundObjects;
    if (stageId === 4) return gameState.foundLockClues;
    return [];
  }

  function worldDistance(position, item) {
    return Math.hypot((position.x - item.x) * 0.9, (position.y - item.y));
  }

  function updatePlayerPosition() {
    var player = stageContent.querySelector("[data-world-player]");
    if (!player) return;
    var position = gameState.playerPositions[currentWorldStage];
    player.style.setProperty("--player-x", position.x + "%");
    player.style.setProperty("--player-y", position.y + "%");
  }

  function getNearestWorldObject() {
    var position = gameState.playerPositions[currentWorldStage];
    var items = worldObjects(currentWorldStage).filter(function (item) {
      return !objectIsCollected(currentWorldStage, item.id);
    });
    items.sort(function (a, b) { return worldDistance(position, a) - worldDistance(position, b); });
    return items[0] || null;
  }

  function updateInteractionHint() {
    var nearest = getNearestWorldObject();
    var message = stageContent.querySelector("[data-world-message]");
    var interact = stageContent.querySelector('[data-action="interact"]');
    if (!message || !interact) return;
    if (nearest && worldDistance(gameState.playerPositions[currentWorldStage], nearest) < 12) {
      message.textContent = "Close enough to investigate " + nearest.title + ".";
      interact.classList.add("is-ready");
      interact.setAttribute("aria-label", "Inspect " + nearest.title);
    } else {
      message.textContent = moveTarget ? "Walking toward a little secret…" :
        (currentWorldStage === 2 ? "Search the garden for a hidden keepsake, then investigate it." :
          currentWorldStage === 1 ? "Wander the mansion and approach one of the keepsake boxes." :
            "Wander the room and approach a glowing symbol.");
      interact.classList.remove("is-ready");
      interact.setAttribute("aria-label", "Inspect nearby object");
    }
  }

  function moveOneStep() {
    if (activeView !== "stage" || ![1, 2, 4].includes(currentWorldStage)) {
      stopMovement();
      return;
    }
    var position = gameState.playerPositions[currentWorldStage];
    var delta = { x: 0, y: 0 };
    if (moveTarget) {
      var destination = findWorldObject(currentWorldStage, moveTarget);
      if (!destination || objectIsCollected(currentWorldStage, moveTarget)) {
        stopMovement();
        return;
      }
      var dx = destination.x - position.x;
      var dy = destination.y - position.y;
      if (worldDistance(position, destination) < 8) {
        var id = moveTarget;
        stopMovement();
        interactWorldObject(id);
        return;
      }
      var magnitude = Math.hypot(dx, dy) || 1;
      delta.x = dx / magnitude * 2.2;
      delta.y = dy / magnitude * 2.2;
    } else {
      if (heldDirection === "left") delta.x = -2.7;
      if (heldDirection === "right") delta.x = 2.7;
      if (heldDirection === "up") delta.y = -2.7;
      if (heldDirection === "down") delta.y = 2.7;
      if (!heldDirection) {
        stopMovement();
        return;
      }
    }
    position.x = Math.max(5, Math.min(95, position.x + delta.x));
    position.y = Math.max(13, Math.min(87, position.y + delta.y));
    positionNeedsSave = true;
    var player = stageContent.querySelector("[data-world-player]");
    if (player) player.classList.add("is-walking");
    updatePlayerPosition();
    updateInteractionHint();
  }

  function startMovement() {
    if (movementTimer) return;
    moveOneStep();
    movementTimer = window.setInterval(moveOneStep, 75);
  }

  function interactWorldObject(id) {
    var item = findWorldObject(currentWorldStage, id);
    if (!item || objectIsCollected(currentWorldStage, id)) return;
    var position = gameState.playerPositions[currentWorldStage];
    if (worldDistance(position, item) >= 12) {
      moveTarget = id;
      startMovement();
      announce("Walking toward " + item.title + ".");
      return;
    }
    stopMovement();
    if (currentWorldStage === 1) {
      gameState.openedBoxes.push(id);
      addClue("box:" + id);
      awardPoints("box-" + id, 15);
      if (gameState.openedBoxes.length === boxContents.length) completeLevel(1, 40);
      saveState();
      updateHud();
      renderMansion();
      playSound("success");
      announce(item.title + " uncovered. " + item.text);
    } else if (currentWorldStage === 2) {
      gameState.foundObjects.push(id);
      gameState.lastFoundObject = id;
      gameState.hintedObject = "";
      addClue("object:" + id);
      awardPoints("garden-" + id, 15);
      if (gameState.foundObjects.length === gardenObjects.length) completeLevel(2, 45);
      saveState();
      updateHud();
      renderGarden();
      playSound("success");
      announce(item.title + " found. " + item.fact);
    } else if (currentWorldStage === 4) {
      gameState.foundLockClues.push(id);
      addClue("lock-clue:" + id);
      awardPoints("symbol-" + id, 10);
      lockFeedback = "";
      saveState();
      updateHud();
      renderCyberLock();
      playSound("success");
      announce(item.position + " discovered. " + item.instruction);
    }
  }

  function inspectNearby() {
    var nearest = getNearestWorldObject();
    if (!nearest) {
      announce("Nothing else is waiting here.");
      return;
    }
    if (worldDistance(gameState.playerPositions[currentWorldStage], nearest) < 12) {
      interactWorldObject(nearest.id);
    } else {
      moveTarget = nearest.id;
      startMovement();
      announce("Walking toward " + nearest.title + ".");
    }
  }

  function requestGardenHint() {
    if (gameState.hintsUsed >= 3 || gameState.foundObjects.length === gardenObjects.length) return;
    var next = gardenObjects.find(function (item) { return gameState.foundObjects.indexOf(item.id) === -1; });
    gameState.hintsUsed += 1;
    gameState.hintedObject = next.id;
    saveState();
    var message = stageContent.querySelector("[data-world-message]");
    if (message) message.textContent = next.hint;
    var target = stageContent.querySelector('[data-world-object="' + next.id + '"]');
    if (target) target.classList.add("is-hinted");
    announce("Garden hint: " + next.hint);
  }

  function placeSticker(id, x, y) {
    var sticker = scrapbookStickers.find(function (item) { return item.id === id; });
    if (!sticker || gameState.placedStickers.indexOf(id) !== -1) return;
    var fallback = defaultStickerPosition(gameState.placedStickers.length);
    gameState.placedStickers.push(id);
    gameState.stickerPositions[id] = {
      x: Math.max(8, Math.min(92, Number.isFinite(x) ? x : fallback.x)),
      y: Math.max(16, Math.min(86, Number.isFinite(y) ? y : fallback.y))
    };
    gameState.stickerRotations[id] = 0;
    gameState.lastPlacedSticker = id;
    selectedSticker = id;
    addClue("sticker:" + id);
    awardPoints("scrapbook-" + id, 15);
    if (gameState.placedStickers.length === scrapbookStickers.length) completeLevel(3, 45);
    saveState();
    updateHud();
    renderScrapbook();
    playSound("success");
    announce(sticker.fact);
  }

  function scrapbookCoordinates(canvas, clientX, clientY) {
    var bounds = canvas.getBoundingClientRect();
    return {
      x: Math.max(8, Math.min(92, (clientX - bounds.left) / bounds.width * 100)),
      y: Math.max(16, Math.min(86, (clientY - bounds.top) / bounds.height * 100))
    };
  }

  function movePlacedSticker(id, x, y, shouldSave) {
    if (gameState.placedStickers.indexOf(id) === -1) return;
    var position = { x: Math.max(8, Math.min(92, x)), y: Math.max(16, Math.min(86, y)) };
    gameState.stickerPositions[id] = position;
    var element = stageContent.querySelector('[data-placed-sticker="' + id + '"]');
    if (element) {
      element.style.left = position.x + "%";
      element.style.top = position.y + "%";
    }
    if (shouldSave) saveState();
  }

  function rotateSelectedSticker() {
    if (!selectedSticker) return;
    gameState.stickerRotations[selectedSticker] =
      ((gameState.stickerRotations[selectedSticker] || 0) + 15) % 360;
    saveState();
    renderScrapbook();
    stageContent.querySelector('[data-placed-sticker="' + selectedSticker + '"]').focus();
    playSound("soft");
  }

  function turnLockDial(index, delta) {
    if (index < 0 || index > 2 || gameState.foundLockClues.length !== lockClues.length) return;
    gameState.lockDigits[index] = (gameState.lockDigits[index] + delta + 10) % 10;
    lockFeedback = "";
    saveState();
    renderCyberLock();
    playSound("soft");
  }

  function unlockCyberDoor() {
    if (gameState.foundLockClues.length !== lockClues.length || gameState.lockUnlocked) return;
    if (!gameState.lockDigits.every(function (digit, index) { return digit === lockCode[index]; })) {
      lockFeedback = "The signal is still out of alignment. Check the three groups in the room and adjust the dials.";
      var feedback = stageContent.querySelector("[data-lock-feedback]");
      if (feedback) feedback.textContent = lockFeedback;
      playSound("wrong");
      return;
    }
    gameState.lockUnlocked = true;
    awardPoints("cyber-door", 45);
    completeLevel(4, 50);
    saveState();
    updateHud();
    renderCyberLock();
    playSound("success");
  }

  function turnFinalDial(index, delta) {
    if (index < 0 || index > 2 || gameState.finalComplete) return;
    gameState.finalDials[index] = (gameState.finalDials[index] + delta + combinationOptions.length) % combinationOptions.length;
    saveState();
    renderFinalTreasure();
    playSound("soft");
  }

  function openFinalTreasure() {
    if (gameState.finalComplete) return;
    var aligned = gameState.finalDials.every(function (selected, index) {
      return combinationOptions[selected].id === finalCombination[index];
    });
    if (!aligned) {
      var feedback = stageContent.querySelector("[data-final-feedback]");
      if (feedback) feedback.textContent = "The wheels have not aligned. Follow the study, hobby, and technology clues in your journal.";
      playSound("wrong");
      return;
    }
    gameState.finalComplete = true;
    addClue("final-treasure");
    awardPoints("final-treasure", 75);
    completeLevel(5, 75);
    saveState();
    updateHud();
    renderVictory();
    playSound("success");
  }

  function resetFinalDials() {
    gameState.finalDials = [0, 0, 0];
    saveState();
    renderFinalTreasure();
  }

  function handleStageAction(action) {
    if (action === "continue-stage") nextLevel();
    else if (action === "back-map") showAdventure("map");
    else if (action === "garden-hint") requestGardenHint();
    else if (action === "interact") inspectNearby();
    else if (action === "rotate-sticker") rotateSelectedSticker();
    else if (action === "unlock-cyber-lock") unlockCyberDoor();
    else if (action === "open-final-treasure") openFinalTreasure();
    else if (action === "clear-final-dials") resetFinalDials();
  }

  function renderVictory() {
    if (!gameState.finalComplete || gameState.completedStages.length !== levelList.length) {
      showAdventure("map");
      return;
    }
    stopMovement();
    showScreen("victory");
    document.getElementById("victory-score").textContent = String(gameState.score);
    document.getElementById("victory-achievements").innerHTML = badgeCatalog.map(function (badge) {
      return '<div class="victory-badge"><span class="victory-badge-icon" aria-hidden="true">' + badge.icon +
        '</span><span><strong>' + badge.name + "</strong><small>World " + badge.id + " cleared</small></span></div>";
    }).join("");
    document.getElementById("profile-box-grid").innerHTML = boxContents.map(function (box, index) {
      var extras = box.id === "happy-place" ? foodIllustrationMarkup() :
        box.id === "three-moods" ? '<div class="mood-preview"><span>🌷 Calm</span><span>😤 Angry</span><span>🍟 Hungry</span></div>' : "";
      return '<article class="mystery-box-card"><div class="mystery-box-card-top"><span>CLUE ' +
        String(index + 1).padStart(2, "0") + '</span><span class="mystery-box-card-icon" aria-hidden="true">' +
        box.icon + "</span></div><h4>" + box.title + "</h4><p>" + box.text + "</p>" + extras + "</article>";
    }).join("");
    var confetti = document.getElementById("victory-confetti");
    var colors = ["#762f3c", "#d4a9a2", "#d7b26f", "#9aa58d", "#e7cbd0"];
    confetti.innerHTML = Array.from({ length: 34 }).map(function (_, index) {
      return '<span class="confetti-piece" style="left:' + Math.round(Math.random() * 100) +
        "%;background:" + colors[index % colors.length] + ";animation-delay:" +
        (Math.random() * 2).toFixed(2) + "s;--drift:" + (Math.round(Math.random() * 110) - 55) +
        'px"></span>';
    }).join("");
    scrollToTop();
    announce("You discovered Samra's Secret World. All five levels are complete.");
  }

  function setPaused(paused) {
    if (adventureScreen.hidden) return;
    if (paused) {
      pausedView = activeView === "pause" ? pausedView : activeView;
      stopMovement();
      showAdventure("pause");
      document.getElementById("resume-game").focus();
      announce("Adventure paused.");
    } else {
      showAdventure(pausedView);
      if (pausedView === "stage") stageContent.focus();
      announce("Adventure resumed.");
    }
  }

  function confirmReset(showMap) {
    if (!window.confirm("Reset all saved progress for Samra's Secret World? This clears opened boxes, discoveries, scrapbook, score, and achievements.")) return false;
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(legacyStorageKey);
    } catch (error) {
      storageAvailable = false;
      storageMessage = "The game restarted, but this browser could not clear its saved progress.";
    }
    stopMovement();
    gameState = defaultState();
    lockFeedback = "";
    scrapbookDrag = null;
    selectedSticker = "";
    activeView = "map";
    pausedView = "map";
    liveMessage.textContent = "";
    updateIntro();
    updateHud();
    if (showMap) showAdventure("map");
    else showScreen("intro");
    if (storageMessage) announce(storageMessage);
    return true;
  }

  startButton.addEventListener("click", function () {
    if (gameState.finalComplete) renderVictory();
    else showAdventure("map");
    playSound("soft");
  });
  document.getElementById("skip-game").addEventListener("click", function () {
    stopMovement();
    showScreen("profile");
    document.getElementById("profile-title").focus({ preventScroll: true });
  });
  document.getElementById("back-to-game").addEventListener("click", function () {
    showScreen("intro");
    updateIntro();
    scrollToTop();
    document.getElementById("intro-title").focus({ preventScroll: true });
  });
  document.getElementById("play-again").addEventListener("click", function () {
    if (gameState.finalComplete) confirmReset(true);
    else showAdventure("map");
    scrollToTop();
  });
  freshButton.addEventListener("click", function () { confirmReset(true); });

  document.querySelectorAll(".avatar-option").forEach(function (button) {
    button.addEventListener("click", function () {
      gameState.avatar = button.dataset.avatar;
      updateIntro();
      saveState();
      playSound("soft");
    });
  });
  soundToggle.addEventListener("click", function () {
    gameState.sound = !gameState.sound;
    syncSoundControl();
    saveState();
    if (gameState.sound) playSound("soft");
  });
  stageMap.addEventListener("click", function (event) {
    var button = event.target.closest("[data-stage]");
    if (button && !button.disabled) renderStage(Number(button.dataset.stage));
  });
  document.getElementById("back-to-map").addEventListener("click", function () {
    showAdventure("map");
  });
  document.getElementById("pause-game").addEventListener("click", function () {
    setPaused(activeView !== "pause");
  });
  document.getElementById("resume-game").addEventListener("click", function () {
    setPaused(false);
  });
  document.getElementById("reset-progress").addEventListener("click", function () {
    confirmReset(true);
  });
  document.getElementById("victory-back-to-map").addEventListener("click", function () {
    showAdventure("map");
    scrollToTop();
  });
  document.getElementById("replay-game").addEventListener("click", function () {
    confirmReset(true);
  });

  stageContent.addEventListener("click", function (event) {
    var worldObject = event.target.closest("[data-world-object]");
    if (worldObject) {
      interactWorldObject(worldObject.dataset.worldObject);
      return;
    }
    var sticker = event.target.closest("[data-sticker]");
    if (sticker) {
      if (suppressStickerClick) {
        suppressStickerClick = false;
        return;
      }
      placeSticker(sticker.dataset.sticker);
      return;
    }
    var placedSticker = event.target.closest("[data-placed-sticker]");
    if (placedSticker) {
      selectedSticker = placedSticker.dataset.placedSticker;
      renderScrapbook();
      var selectedElement = stageContent.querySelector('[data-placed-sticker="' + selectedSticker + '"]');
      if (selectedElement) selectedElement.focus();
      return;
    }
    var lockDial = event.target.closest("[data-lock-dial]");
    if (lockDial) {
      turnLockDial(Number(lockDial.dataset.lockDial), Number(lockDial.dataset.delta));
      return;
    }
    var finalDial = event.target.closest("[data-final-dial]");
    if (finalDial) {
      turnFinalDial(Number(finalDial.dataset.finalDial), Number(finalDial.dataset.delta));
      return;
    }
    var action = event.target.closest("[data-action]");
    if (action) handleStageAction(action.dataset.action);
  });

  stageContent.addEventListener("pointerdown", function (event) {
    var directionButton = event.target.closest("[data-move]");
    if (directionButton) {
      event.preventDefault();
      directionButton.setPointerCapture(event.pointerId);
      heldDirection = directionButton.dataset.move;
      startMovement();
      return;
    }
    var placed = event.target.closest("[data-placed-sticker]");
    var palette = event.target.closest("[data-sticker]");
    var canvas = stageContent.querySelector("#scrapbook-canvas");
    if ((!placed && !palette) || !canvas || event.button !== 0) return;
    var source = placed || palette;
    if (placed) event.preventDefault();
    source.setPointerCapture(event.pointerId);
    scrapbookDrag = {
      id: placed ? placed.dataset.placedSticker : palette.dataset.sticker,
      pointerId: event.pointerId,
      canvas: canvas,
      source: source,
      fromPalette: Boolean(palette),
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      position: scrapbookCoordinates(canvas, event.clientX, event.clientY),
      preview: null
    };
  });
  stageContent.addEventListener("pointermove", function (event) {
    if (!scrapbookDrag || event.pointerId !== scrapbookDrag.pointerId) return;
    scrapbookDrag.position = scrapbookCoordinates(scrapbookDrag.canvas, event.clientX, event.clientY);
    if (scrapbookDrag.fromPalette) {
      if (Math.hypot(event.clientX - scrapbookDrag.startX, event.clientY - scrapbookDrag.startY) < 8) return;
      scrapbookDrag.moved = true;
      scrapbookDrag.source.classList.add("is-dragging");
      if (!scrapbookDrag.preview) {
        scrapbookDrag.preview = document.createElement("span");
        scrapbookDrag.preview.className = "scrapbook-drag-preview";
        scrapbookDrag.preview.setAttribute("aria-hidden", "true");
        scrapbookDrag.preview.textContent = scrapbookStickers.find(function (item) {
          return item.id === scrapbookDrag.id;
        }).icon;
        scrapbookDrag.canvas.appendChild(scrapbookDrag.preview);
      }
      scrapbookDrag.preview.style.left = scrapbookDrag.position.x + "%";
      scrapbookDrag.preview.style.top = scrapbookDrag.position.y + "%";
    } else {
      scrapbookDrag.moved = true;
      movePlacedSticker(scrapbookDrag.id, scrapbookDrag.position.x, scrapbookDrag.position.y, false);
    }
  });
  function finishPointerAction(event) {
    if (event.target.closest("[data-move]")) {
      heldDirection = "";
      if (!moveTarget) stopMovement();
    }
    if (!scrapbookDrag || event.pointerId !== scrapbookDrag.pointerId) return;
    if (scrapbookDrag.fromPalette) {
      var bounds = scrapbookDrag.canvas.getBoundingClientRect();
      var inside = event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      if (scrapbookDrag.preview) scrapbookDrag.preview.remove();
      scrapbookDrag.source.classList.remove("is-dragging");
      var shouldPlace = scrapbookDrag.moved && inside && event.type === "pointerup";
      var id = scrapbookDrag.id;
      var position = scrapbookDrag.position;
      scrapbookDrag = null;
      if (shouldPlace) {
        suppressStickerClick = true;
        placeSticker(id, position.x, position.y);
        window.setTimeout(function () { suppressStickerClick = false; }, 0);
      }
      return;
    }
    var moved = scrapbookDrag.moved;
    var stickerId = scrapbookDrag.id;
    var stickerPosition = scrapbookDrag.position;
    scrapbookDrag = null;
    if (moved) {
      suppressStickerClick = true;
      movePlacedSticker(stickerId, stickerPosition.x, stickerPosition.y, true);
      window.setTimeout(function () { suppressStickerClick = false; }, 0);
    }
  }
  stageContent.addEventListener("pointerup", finishPointerAction);
  stageContent.addEventListener("pointercancel", finishPointerAction);
  stageContent.addEventListener("keydown", function (event) {
    var selected = event.target.closest("[data-placed-sticker]");
    if (!selected) return;
    var position = gameState.stickerPositions[selected.dataset.placedSticker];
    if (!position) return;
    var offsets = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] };
    var offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    movePlacedSticker(selected.dataset.placedSticker, position.x + offset[0], position.y + offset[1], true);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && activeView === "pause") {
      setPaused(false);
      return;
    }
    if (activeView !== "stage" || ![1, 2, 4].includes(currentWorldStage)) return;
    if (event.target.matches("input, textarea, select")) return;
    var key = event.key.toLowerCase();
    var directions = {
      arrowleft: "left", a: "left", arrowright: "right", d: "right",
      arrowup: "up", w: "up", arrowdown: "down", s: "down"
    };
    if (directions[key]) {
      event.preventDefault();
      heldDirection = directions[key];
      startMovement();
    } else if ((key === "e" || key === " ") && !event.repeat &&
      !event.target.matches("button, a")) {
      event.preventDefault();
      inspectNearby();
    }
  });
  document.addEventListener("keyup", function (event) {
    var key = event.key.toLowerCase();
    if (["arrowleft", "a", "arrowright", "d", "arrowup", "w", "arrowdown", "s"].indexOf(key) !== -1) {
      heldDirection = "";
      if (!moveTarget) stopMovement();
    }
  });
  window.addEventListener("blur", stopMovement);

  document.getElementById("profile-food-illustration").innerHTML = foodIllustrationMarkup();
  gameState = loadState();
  if (gameState.finalComplete && gameState.completedStages.length === levelList.length) {
    gameState.currentStage = 5;
  }
  updateIntro();
  updateHud();
})();
