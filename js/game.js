"use strict";

(function () {
  var storageKey = "samra-secret-world-progress-v1";
  var legacyStorageKey = "samra-mystery-box-progress-v1";
  var budget = 100;
  var stages = [
    { id: 1, title: "Mystery Box Challenge", icon: "🎁", achievement: "FIRST DISCOVERY" },
    { id: 2, title: "Find the Hidden Objects", icon: "🔎", achievement: "SHARP EYES" },
    { id: 3, title: "Build Samra's World", icon: "📖", achievement: "SCRAPBOOK ARTIST" },
    { id: 4, title: "Cyber Lock", icon: "🔒", achievement: "CYBER DETECTIVE" },
    { id: 5, title: "Shopping Challenge", icon: "🛍️", achievement: "SHOPPING STAR" },
    { id: 6, title: "Final Treasure", icon: "🗝️", achievement: "SECRET WORLD EXPLORER" }
  ];
  var avatarNames = { star: "Little Star", explorer: "Pink Explorer", cat: "Curious Cat" };
  var boxContents = [
    { id: "meet-samra", title: "MEET SAMRA", text: "Hi! I'm Samra Mahmudova. I'm a calm person who enjoys the little things in life.", icon: "✦" },
    { id: "my-university", title: "MY UNIVERSITY", text: "I'm studying Computer Science at ADA University.", icon: "▤" },
    { id: "music-time", title: "MUSIC TIME", text: "Listening to music is one of my favorite hobbies. My music taste? No particular limits — anything goes!", icon: "♫" },
    { id: "happy-place", title: "MY FAVORITE THINGS", text: "Food, shopping, and looking at myself are among my favorite things. My favorite food choice is McDonald's.", icon: "♡" },
    { id: "three-moods", title: "MY THREE MOODS", text: "Calm, angry, hungry.", icon: "☻" },
    { id: "tech-world", title: "MY TECH INTEREST", text: "Cybersecurity is the field of Computer Science that interests me.", icon: "⌑" },
    { id: "happy-things", title: "WHAT MAKES ME HAPPY?", text: "Food and shopping. Sometimes happiness really is that simple.", icon: "♡" },
    { id: "motivation", title: "MY MOTIVATION", text: "My dreams motivate me to keep moving forward.", icon: "✧" }
  ];
  var hiddenObjects = [
    { id: "music-note", title: "Music note", icon: "♫", x: "13%", y: "19%", hint: "Look near the round window for a little music note.", fact: "Listening to music is one of Samra's favorite hobbies." },
    { id: "burger", title: "Burger", icon: "🍔", x: "34%", y: "69%", hint: "A tasty clue is tucked close to the low table.", fact: "McDonald's is one of Samra's favorite food choices." },
    { id: "shopping-bag", title: "Shopping bag", icon: "🛍️", x: "58%", y: "43%", hint: "Check around the cushioned chair for a shopping bag.", fact: "Shopping is one of Samra's favorite things." },
    { id: "mirror", title: "Mirror", icon: "🪞", x: "83%", y: "20%", hint: "A mirror is waiting beside the framed picture.", fact: "Looking at herself is one of Samra's favorite things." },
    { id: "laptop", title: "Laptop", icon: "💻", x: "68%", y: "72%", hint: "Look along the writing desk for a tiny laptop.", fact: "Samra studies Computer Science at ADA University." },
    { id: "lock", title: "Lock", icon: "🔒", x: "42%", y: "22%", hint: "The little lock is close to the bookshelf.", fact: "Cybersecurity is the area of Computer Science that interests Samra." },
    { id: "star", title: "Star", icon: "✦", x: "17%", y: "84%", hint: "A star has landed near the plant on the floor.", fact: "Samra's dreams motivate her to keep moving forward." },
    { id: "gift-box", title: "Gift box", icon: "🎁", x: "88%", y: "76%", hint: "The last keepsake is near the edge of the rug.", fact: "Samra Mahmudova is a calm person who enjoys the little things in life." }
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
    { id: "bookshelf", title: "THE BOOKSHELF", position: "FIRST DIAL", instruction: "Count the books on this shelf.", icons: ["📚", "📚", "📚"] },
    { id: "window-stars", title: "THE WINDOW", position: "SECOND DIAL", instruction: "Count the stars in the window.", icons: ["✦", "✦", "✦", "✦", "✦"] },
    { id: "keepsake-keys", title: "THE KEEPSAKE BOWL", position: "THIRD DIAL", instruction: "Count the keys in the bowl.", icons: ["🗝️", "🗝️"] }
  ];
  var lockCode = [3, 5, 2];
  var shopItems = [
    { id: "burger", name: "Burger", icon: "🍔", price: 15 },
    { id: "fries", name: "Fries", icon: "🍟", price: 5 },
    { id: "bag", name: "Shopping bag", icon: "🛍️", price: 25 },
    { id: "accessory", name: "Cute accessory", icon: "🎀", price: 20 },
    { id: "dessert", name: "Dessert", icon: "🍰", price: 10 },
    { id: "gift", name: "Mystery gift", icon: "🎁", price: 30 }
  ];
  var combination = ["book", "music", "lock"];
  var combinationOptions = [
    { id: "book", name: "Study clue", icon: "📚" },
    { id: "music", name: "Hobby clue", icon: "♫" },
    { id: "lock", name: "Tech clue", icon: "🔒" },
    { id: "mirror", name: "Mirror clue", icon: "🪞" },
    { id: "star", name: "Dream clue", icon: "✦" }
  ];
  var badgeCatalog = stages.map(function (stage) {
    return { id: stage.id, name: stage.achievement, icon: stage.icon };
  });
  var audioContext = null;
  var storageAvailable = true;
  var storageMessage = "";
  var gameState;
  var lockFeedback = "";
  var scrapbookDrag = null;
  var activeView = "map";
  var pausedView = "map";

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
      version: 1,
      avatar: "star",
      score: 0,
      currentStage: 1,
      completedStages: [],
      openedBoxes: [],
      foundObjects: [],
      hintsUsed: 0,
      hintedObject: "",
      lastFoundObject: "",
      placedStickers: [],
      stickerPositions: {},
      lastPlacedSticker: "",
      foundLockClues: [],
      lockDigits: [0, 0, 0],
      lockUnlocked: false,
      cartItems: [],
      shopComplete: false,
      finalDials: [0, 0, 0],
      finalComplete: false,
      achievements: [],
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
      hiddenObjects.some(function (item) { return id === "object:" + item.id; }) ||
      scrapbookStickers.some(function (sticker) { return id === "sticker:" + sticker.id; }) ||
      lockClues.some(function (clue) { return id === "lock-clue:" + clue.id; }) ||
      id === "shopping-happy-place" || id === "final-treasure";
  }

  function normalizeState(raw) {
    var restored = defaultState();
    if (!raw || raw.version !== 1) return restored;
    restored.avatar = Object.prototype.hasOwnProperty.call(avatarNames, raw.avatar) ? raw.avatar : "star";
    restored.score = safeNumber(raw.score, 0, 1000000, 0);
    restored.openedBoxes = uniqueValues(raw.openedBoxes, boxContents.map(function (box) { return box.id; }));
    restored.foundObjects = uniqueValues(raw.foundObjects, hiddenObjects.map(function (item) { return item.id; }));
    restored.hintsUsed = safeNumber(raw.hintsUsed, 0, 3, 0);
    restored.hintedObject = hiddenObjects.some(function (item) {
      return item.id === raw.hintedObject && restored.foundObjects.indexOf(item.id) === -1;
    }) ? raw.hintedObject : "";
    restored.lastFoundObject = hiddenObjects.some(function (item) {
      return item.id === raw.lastFoundObject && restored.foundObjects.indexOf(item.id) !== -1;
    }) ? raw.lastFoundObject : "";
    restored.placedStickers = uniqueValues(raw.placedStickers, scrapbookStickers.map(function (sticker) { return sticker.id; }));
    restored.lastPlacedSticker = scrapbookStickers.some(function (sticker) {
      return sticker.id === raw.lastPlacedSticker && restored.placedStickers.indexOf(sticker.id) !== -1;
    }) ? raw.lastPlacedSticker : (restored.placedStickers[restored.placedStickers.length - 1] || "");
    restored.stickerPositions = {};
    if (raw.stickerPositions && typeof raw.stickerPositions === "object" && !Array.isArray(raw.stickerPositions)) {
      restored.placedStickers.forEach(function (id) {
        var position = raw.stickerPositions[id];
        var x = Number(position && position.x);
        var y = Number(position && position.y);
        if (Number.isFinite(x) && Number.isFinite(y)) {
          restored.stickerPositions[id] = {
            x: Math.max(20, Math.min(80, x)),
            y: Math.max(14, Math.min(86, y))
          };
        }
      });
    }
    restored.foundLockClues = uniqueValues(raw.foundLockClues, lockClues.map(function (clue) { return clue.id; }));
    restored.lockDigits = [0, 1, 2].map(function (index) {
      return safeNumber(raw.lockDigits && raw.lockDigits[index], 0, 9, 0);
    });
    restored.lockUnlocked = raw.lockUnlocked === true &&
      restored.foundLockClues.length === lockClues.length &&
      restored.lockDigits.every(function (digit, index) { return digit === lockCode[index]; });
    restored.cartItems = uniqueValues(raw.cartItems, shopItems.map(function (item) { return item.id; }));
    restored.shopComplete = raw.shopComplete === true &&
      restored.cartItems.length >= 3 &&
      restored.cartItems.reduce(function (total, id) {
        return total + shopItems.find(function (item) { return item.id === id; }).price;
      }, 0) <= budget;
    restored.finalDials = [0, 0, 0].map(function (_, index) {
      return safeNumber(raw.finalDials && raw.finalDials[index], 0, combinationOptions.length - 1, 0);
    });
    restored.finalComplete = raw.finalComplete === true &&
      restored.finalDials.every(function (dial, index) { return combinationOptions[dial].id === combination[index]; });
    restored.sound = raw.sound !== false;
    if (raw.scored && typeof raw.scored === "object" && !Array.isArray(raw.scored)) {
      Object.keys(raw.scored).forEach(function (key) {
        if (raw.scored[key] === true) restored.scored[key] = true;
      });
    }

    var completedConditions = [
      restored.openedBoxes.length === boxContents.length,
      restored.foundObjects.length === hiddenObjects.length,
      restored.placedStickers.length === scrapbookStickers.length,
      restored.lockUnlocked,
      restored.shopComplete,
      restored.finalComplete
    ];
    for (var index = 0; index < completedConditions.length; index += 1) {
      if (!completedConditions[index]) break;
      restored.completedStages.push(index + 1);
      restored.achievements.push(badgeCatalog[index].id);
    }
    restored.currentStage = Math.min(
      restored.completedStages.length + 1,
      safeNumber(raw.currentStage, 1, stages.length, 1)
    );
    restored.clues = uniqueValues(raw.clues, raw.clues);
    restored.clues = restored.clues.filter(clueIsKnown);
    restored.openedBoxes.forEach(function (id) { ensureClue(restored, "box:" + id); });
    restored.foundObjects.forEach(function (id) { ensureClue(restored, "object:" + id); });
    restored.placedStickers.forEach(function (id) { ensureClue(restored, "sticker:" + id); });
    restored.foundLockClues.forEach(function (id) { ensureClue(restored, "lock-clue:" + id); });
    if (restored.shopComplete) ensureClue(restored, "shopping-happy-place");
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
      migrated.avatar = Object.prototype.hasOwnProperty.call(avatarNames, legacy.avatar) ? legacy.avatar : "star";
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
      if (migrated.openedBoxes.length === boxContents.length) {
        migrated.completedStages.push(1);
        migrated.achievements.push(badgeCatalog[0].id);
        migrated.currentStage = 2;
      }
      return migrated;
    } catch (error) {
      storageMessage = "Your previous save could not be read. You can still start a new adventure.";
      return defaultState();
    }
  }

  function loadState() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (!saved) return loadLegacyState();
      try {
        return normalizeState(JSON.parse(saved));
      } catch (error) {
        storageMessage = "Your saved adventure could not be read. You can still start a new one.";
        return defaultState();
      }
    } catch (error) {
      storageAvailable = false;
      storageMessage = "Saved progress is unavailable in this browser. You can still play.";
      return defaultState();
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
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
    startButton.innerHTML = gameState.completedStages.length === stages.length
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
      gain.gain.exponentialRampToValueAtTime(0.05, startAt + 0.025);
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

  function completeStage(stageId, bonus) {
    if (gameState.completedStages.indexOf(stageId) !== -1) return;
    gameState.completedStages.push(stageId);
    gameState.completedStages.sort(function (a, b) { return a - b; });
    var badge = badgeCatalog[stageId - 1];
    if (gameState.achievements.indexOf(badge.id) === -1) gameState.achievements.push(badge.id);
    awardPoints("stage-bonus-" + stageId, bonus);
    saveState();
    updateHud();
    playSound("success");
    announce(stages[stageId - 1].title + " complete. The next stage is unlocked.");
  }

  function showScreen(screen) {
    introScreen.hidden = screen !== "intro";
    profileScreen.hidden = screen !== "profile";
    adventureScreen.hidden = screen !== "adventure";
    victoryScreen.hidden = screen !== "victory";
  }

  function showAdventure(view) {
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
    var boxMatch = boxContents.find(function (box) { return id === "box:" + box.id; });
    if (boxMatch) return { title: boxMatch.title, text: boxMatch.text, icon: boxMatch.icon };
    var objectMatch = hiddenObjects.find(function (item) { return id === "object:" + item.id; });
    if (objectMatch) return { title: objectMatch.title, text: objectMatch.fact, icon: objectMatch.icon };
    var stickerMatch = scrapbookStickers.find(function (sticker) { return id === "sticker:" + sticker.id; });
    if (stickerMatch) return { title: stickerMatch.title, text: stickerMatch.fact, icon: stickerMatch.icon.split(" ")[0] };
    var lockClueMatch = lockClues.find(function (clue) { return id === "lock-clue:" + clue.id; });
    if (lockClueMatch) return { title: lockClueMatch.title, text: lockClueMatch.instruction, icon: lockClueMatch.icons[0] };
    if (id === "shopping-happy-place") {
      return { title: "A LITTLE HAPPY PLACE", text: "Food and shopping. Sometimes happiness really is that simple.", icon: "♡" };
    }
    if (id === "final-treasure") {
      return { title: "THE SECRET WORLD", text: "The study, hobby, and cybersecurity clues opened the final treasure.", icon: "🗝️" };
    }
    return null;
  }

  function renderClues() {
    clueCount.textContent = String(gameState.clues.length);
    journalClueCount.textContent = gameState.clues.length + (gameState.clues.length === 1 ? " CLUE" : " CLUES");
    if (!gameState.clues.length) {
      clueList.innerHTML = '<p class="clue-empty">Your first little clue is waiting inside a mystery box.</p>';
      return;
    }
    clueList.innerHTML = gameState.clues.map(function (id) {
      var clue = clueDetails(id);
      if (!clue) return "";
      return '<article class="clue-card"><span class="clue-card-icon" aria-hidden="true">' + clue.icon +
        '</span><div><h4>' + clue.title + '</h4><p>' + clue.text + "</p></div></article>";
    }).join("");
  }

  function renderStageMap() {
    stageMap.innerHTML = stages.map(function (stage) {
      var complete = gameState.completedStages.indexOf(stage.id) !== -1;
      var unlocked = stage.id === 1 || gameState.completedStages.indexOf(stage.id - 1) !== -1;
      var status = complete ? "COMPLETED" : unlocked ? "UNLOCKED" : "LOCKED";
      return '<button class="stage-map-card' + (complete ? " is-complete" : "") +
        (!unlocked ? " is-locked" : "") + '" type="button" data-stage="' + stage.id + '"' +
        (!unlocked ? " disabled" : "") + ' aria-label="Stage ' + stage.id + ": " + stage.title + ", " + status.toLowerCase() + '">' +
        '<span class="map-stage-number">STAGE ' + String(stage.id).padStart(2, "0") + '</span>' +
        '<span class="map-stage-icon" aria-hidden="true">' + stage.icon + "</span>" +
        "<strong>" + stage.title + "</strong><span class=\"map-stage-status\">" +
        (complete ? "✓ " : unlocked ? "↗ " : "⌑ ") + status + "</span></button>";
    }).join("");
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
    var stage = stages[gameState.currentStage - 1] || stages[0];
    stageValue.textContent = String(stage.id).padStart(2, "0");
    stageTitle.textContent = stage.title;
    progressLabel.textContent = gameState.completedStages.length + " OF " + stages.length + " STAGES";
    var percentage = Math.round(gameState.completedStages.length / stages.length * 100);
    progressFill.style.width = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", String(percentage));
    renderStageMap();
    renderAchievements();
    renderClues();
    syncSoundControl();
  }

  function stageHeading(stageId, title, description, decoration) {
    return '<header class="stage-heading"><div><p class="eyebrow">STAGE ' +
      String(stageId).padStart(2, "0") + " · " + stages[stageId - 1].title.toUpperCase() +
      '</p><h2>' + title + '</h2><p class="stage-description">' + description +
      '</p></div><span class="stage-heading-art" aria-hidden="true">' + decoration + "</span></header>";
  }

  function foodIllustrationMarkup() {
    return '<div class="food-doodles" aria-label="Cute burger and fries illustrations">' +
      '<svg viewBox="0 0 100 82" role="img" aria-label="Smiling burger"><path d="M12 39c2-17 16-27 38-27s36 10 38 27z" fill="#e9bb78" stroke="#8b5747" stroke-width="3"/><ellipse cx="37" cy="27" rx="2" ry="1.4" fill="#8b5747"/><ellipse cx="52" cy="22" rx="2" ry="1.4" fill="#8b5747"/><ellipse cx="66" cy="28" rx="2" ry="1.4" fill="#8b5747"/><path d="M12 42h76l-7 9 7 6H12l7-6z" fill="#96a66f" stroke="#63724e" stroke-width="2"/><rect x="14" y="56" width="72" height="9" rx="4" fill="#8e5949"/><path d="M14 66h72c-2 8-12 11-36 11S16 74 14 66z" fill="#e9bb78" stroke="#8b5747" stroke-width="3"/><circle cx="42" cy="48" r="1.8" fill="#533c36"/><circle cx="58" cy="48" r="1.8" fill="#533c36"/><path d="M45 52q5 4 10 0" fill="none" stroke="#533c36" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '<svg viewBox="0 0 80 82" role="img" aria-label="Smiling fries"><path d="m18 22 4-17 8 2-1 18m6-2 1-19 8 1 1 19m6 1 5-18 8 2-3 19" fill="#edc365" stroke="#a9783f" stroke-width="3" stroke-linejoin="round"/><path d="m13 26 54-1-8 49q-18 10-38 0z" fill="#b85d6d" stroke="#7b3741" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="50" r="2" fill="#533c36"/><circle cx="49" cy="50" r="2" fill="#533c36"/><path d="M35 57q6 5 12 0" fill="none" stroke="#533c36" stroke-width="2" stroke-linecap="round"/></svg></div>';
  }

  function completionMarkup(stageId, message) {
    var nextStage = stageId < stages.length ? stages[stageId] : null;
    return '<section class="stage-finish" aria-live="polite"><span class="stage-finish-star" aria-hidden="true">✦</span>' +
      '<p class="eyebrow">STAGE ' + String(stageId).padStart(2, "0") + " COMPLETE</p>" +
      "<h3>Lovely work, explorer.</h3><p>" + message + "</p><div class=\"stage-finish-actions\">" +
      (nextStage ? '<button class="quest-button button-primary" type="button" data-action="continue-stage">CONTINUE TO STAGE ' +
        String(nextStage.id).padStart(2, "0") + ' <span aria-hidden="true">↗</span></button>' : "") +
      '<button class="quest-button button-quiet" type="button" data-action="back-map">BACK TO MAP</button></div></section>';
  }

  function openMysteryBox(id) {
    var box = boxContents.find(function (item) { return item.id === id; });
    if (!box || gameState.openedBoxes.indexOf(id) !== -1) return;
    gameState.openedBoxes.push(id);
    addClue("box:" + id);
    awardPoints("box-" + id, 12);
    if (gameState.openedBoxes.length === boxContents.length) completeStage(1, 32);
    saveState();
    updateHud();
    renderStage(1, false);
    playSound("success");
    announce(box.title + " opened. " + box.text);
  }

  function renderMysteryBoxes() {
    var opened = gameState.openedBoxes.length;
    var cards = boxContents.map(function (box, index) {
      var isOpen = gameState.openedBoxes.indexOf(box.id) !== -1;
      if (!isOpen) {
        return '<button class="secret-box-card" type="button" data-box="' + box.id +
          '" aria-label="Open mystery box ' + (index + 1) + '">' +
          '<span class="secret-box-art" aria-hidden="true">🎁</span><span class="secret-box-index">BOX ' +
          String(index + 1).padStart(2, "0") + "</span><strong>Open a little secret</strong>" +
          '<span class="secret-box-hint">Tap to unwrap <span aria-hidden="true">↗</span></span></button>';
      }
      var extras = box.id === "happy-place" ? foodIllustrationMarkup() :
        box.id === "three-moods" ? '<div class="mood-preview"><span>🌷 Calm</span><span>😤 Angry</span><span>🍟 Hungry</span></div>' : "";
      return '<article class="mystery-box-card is-open"><div class="mystery-box-card-top"><span>BOX ' +
        String(index + 1).padStart(2, "0") + '</span><span class="mystery-box-card-icon" aria-hidden="true">' +
        box.icon + "</span></div><h3>" + box.title + "</h3><p>" + box.text + "</p>" + extras + "</article>";
    }).join("");
    stageContent.innerHTML = stageHeading(1, "A little gift for you", "Open all eight boxes in any order. Each one reveals a true detail about Samra and adds a clue to your pocket journal.", "🎁") +
      '<div class="challenge-counter"><span>YOUR OPEN BOXES</span><strong>' + opened + " / 8</strong></div>" +
      '<div class="secret-box-grid">' + cards + "</div>" +
      (gameState.completedStages.indexOf(1) !== -1
        ? completionMarkup(1, "All eight personal clues are yours. The next map stop is now unlocked.")
        : '<p class="stage-nudge" aria-live="polite">A ribbon, a sparkle, a little story—choose any box to begin.</p>');
  }

  function renderHiddenObjects() {
    var found = gameState.foundObjects.length;
    var tokens = hiddenObjects.map(function (item) {
      var isFound = gameState.foundObjects.indexOf(item.id) !== -1;
      var hinted = gameState.hintedObject === item.id && !isFound;
      return '<button class="room-object' + (isFound ? " is-found" : "") + (hinted ? " is-hinted" : "") +
        '" type="button" data-object="' + item.id + '" style="left:' + item.x + ";top:" + item.y +
        '" aria-label="' + (isFound ? item.title + ", found" : "Find hidden object: " + item.title) +
        '"' + (isFound ? " disabled" : "") + '><span aria-hidden="true">' +
        (isFound ? "✓" : item.icon) + "</span></button>";
    }).join("");
    var hintText = gameState.hintedObject
      ? hiddenObjects.find(function (item) { return item.id === gameState.hintedObject; }).hint
      : "Look carefully around the room. Three gentle hints are available if you need them.";
    var latest = hiddenObjects.find(function (item) { return item.id === gameState.lastFoundObject; });
    stageContent.innerHTML = stageHeading(2, "A room full of little secrets", "Eight keepsakes are tucked into this illustrated room. Tap each one you spot to uncover its personal clue.", "🔎") +
      '<div class="object-hunt-toolbar"><strong>FOUND <span id="object-counter">' + found + " / 8</span></strong>" +
      '<button class="quest-button button-outline hint-button" type="button" data-action="hint"' +
      (gameState.hintsUsed >= 3 || found === hiddenObjects.length ? " disabled" : "") +
      '>HINT · ' + (3 - gameState.hintsUsed) + " LEFT</button></div>" +
      '<p class="object-hint" id="object-hint" aria-live="polite">' + hintText + "</p>" +
      '<div class="mystery-room" aria-label="Illustrated room with eight hidden objects">' +
      '<div class="room-window" aria-hidden="true"><span>✦</span><span>✧</span></div>' +
      '<div class="room-picture" aria-hidden="true">✿</div><div class="room-shelf" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="room-lamp" aria-hidden="true"></div><div class="room-plant" aria-hidden="true">✿</div>' +
      '<div class="room-chair" aria-hidden="true"></div><div class="room-table" aria-hidden="true"></div>' +
      '<div class="room-rug" aria-hidden="true"></div>' + tokens + "</div>" +
      '<p class="object-discovery" id="object-discovery" aria-live="polite">' +
      (latest ? "<strong>" + latest.title + " found!</strong> " + latest.fact : "Each found object adds a personal clue to your journal.") +
      "</p>" +
      (gameState.completedStages.indexOf(2) !== -1
        ? completionMarkup(2, "Sharp eyes! Every keepsake in the room has been found.")
        : "");
  }

  function defaultStickerPosition(index) {
    var positions = [
      { x: 20, y: 22 }, { x: 51, y: 20 }, { x: 80, y: 28 }, { x: 28, y: 54 },
      { x: 69, y: 52 }, { x: 44, y: 78 }, { x: 80, y: 78 }
    ];
    return positions[index] || { x: 50, y: 50 };
  }

  function renderScrapbook() {
    var lastSticker = scrapbookStickers.find(function (sticker) {
      return sticker.id === gameState.lastPlacedSticker;
    });
    var placed = gameState.placedStickers.map(function (id, index) {
      var sticker = scrapbookStickers.find(function (item) { return item.id === id; });
      var position = gameState.stickerPositions[id] || defaultStickerPosition(index);
      return '<button class="placed-sticker" type="button" data-placed-sticker="' + id +
        '" style="left:' + position.x + "%;top:" + position.y + '%" aria-label="Move ' +
        sticker.title + ' sticker. Use arrow keys to arrange it."><span aria-hidden="true">' +
        sticker.icon + "</span></button>";
    }).join("");
    var available = scrapbookStickers.filter(function (sticker) {
      return gameState.placedStickers.indexOf(sticker.id) === -1;
    }).map(function (sticker) {
      return '<button class="scrapbook-sticker" type="button" data-sticker="' +
        sticker.id + '" aria-label="Place ' + sticker.title + ' sticker"><span aria-hidden="true">' +
        sticker.icon + '</span><strong>' + sticker.title + "</strong></button>";
    }).join("");
    stageContent.innerHTML = stageHeading(3, "A page full of little details", "Tap a sticker to place it, or drag it onto the page. Arrange the keepsakes freely; each one reveals a true little detail about Samra.", "✿") +
      '<div class="scrapbook-progress"><span>STICKERS ON THE PAGE</span><strong>' +
      gameState.placedStickers.length + " / " + scrapbookStickers.length + "</strong></div>" +
      '<div class="scrapbook-layout"><aside class="scrapbook-tray" aria-label="Sticker collection"><p class="eyebrow">THE STICKER DRAWER</p>' +
      '<div class="scrapbook-sticker-list">' + (available || '<p class="scrapbook-all-placed">Every keepsake is on the page.</p>') +
      '</div></aside><div class="scrapbook-canvas" id="scrapbook-canvas" role="region" aria-label="Samra’s scrapbook page">' +
      '<span class="scrapbook-page-label">SAMRA’S LITTLE WORLD</span><span class="scrapbook-page-flower" aria-hidden="true">✿</span>' +
      placed + '<span class="scrapbook-page-note" aria-hidden="true">made of little things</span></div></div>' +
      '<p class="scrapbook-fact" id="scrapbook-fact" role="status" aria-live="polite">' +
      (lastSticker ? "<strong>" + lastSticker.title + ":</strong> " + lastSticker.fact :
        "Choose a sticker from the drawer to begin your page.") + "</p>" +
      (gameState.completedStages.indexOf(3) !== -1
        ? completionMarkup(3, "Your scrapbook is complete, with every part of Samra's world in place.")
        : "");
  }

  function renderCyberLock() {
    if (gameState.lockUnlocked) {
      stageContent.innerHTML = stageHeading(4, "The little lock is open", "The three counted clues aligned the fictional combination lock.", "🔒") +
        '<div class="cyber-complete-lock" aria-hidden="true">🔓</div>' +
        completionMarkup(4, "The keepsake-room clues opened the cybersecurity lock.");
      return;
    }
    var clues = lockClues.map(function (clue) {
      var found = gameState.foundLockClues.indexOf(clue.id) !== -1;
      return '<button class="lock-clue' + (found ? " is-found" : "") + '" type="button" data-lock-clue="' +
        clue.id + '" aria-pressed="' + String(found) + '"' + (found ? " disabled" : "") + '>' +
        '<span class="lock-clue-position">' + clue.position + '</span><strong>' + clue.title + '</strong>' +
        '<span class="lock-clue-icons" aria-hidden="true">' + clue.icons.join("") + '</span>' +
        '<span class="lock-clue-instruction">' + clue.instruction + '</span>' +
        '<span class="lock-clue-action">' + (found ? "CLUE COLLECTED" : "EXAMINE CLUE") + "</span></button>";
    }).join("");
    var dials = gameState.lockDigits.map(function (digit, index) {
      var label = ["first", "second", "third"][index];
      return '<div class="lock-dial"><button class="dial-turn" type="button" data-lock-dial="' + index +
        '" data-delta="-1" aria-label="Lower the ' + label + ' dial"' +
        (gameState.foundLockClues.length !== lockClues.length ? " disabled" : "") + '>−</button>' +
        '<output aria-label="' + label + ' dial digit">' + digit + '</output><button class="dial-turn" type="button" data-lock-dial="' +
        index + '" data-delta="1" aria-label="Raise the ' + label + ' dial"' +
        (gameState.foundLockClues.length !== lockClues.length ? " disabled" : "") + '>+</button></div>';
    }).join("");
    var cluesReady = gameState.foundLockClues.length === lockClues.length;
    stageContent.innerHTML = stageHeading(4, "A code hidden in plain sight", "Explore the illustrated keepsakes, count each group, and use those counts to set the three brass dials. This is a fictional lock; no real password is needed.", "🔒") +
      '<div class="cyber-puzzle"><div class="cyber-lock-art" aria-hidden="true">🔐</div>' +
      '<div class="lock-clue-progress"><span>ENVIRONMENT CLUES</span><strong>' +
      gameState.foundLockClues.length + " / " + lockClues.length + " DISCOVERED</strong></div>" +
      '<div class="lock-clue-grid">' + clues + '</div><div class="combination-lock">' +
      '<p class="eyebrow">COUNT LEFT TO RIGHT</p><div class="lock-dials">' + dials +
      '</div><button class="quest-button button-primary lock-submit" type="button" data-action="unlock-cyber-lock"' +
      (cluesReady ? "" : " disabled") + '>TURN THE KEY <span aria-hidden="true">↗</span></button>' +
      '<p class="activity-feedback" id="lock-feedback" aria-live="polite">' +
      (lockFeedback || (cluesReady ? "Set each dial to match the counts you discovered." : "Examine all three illustrated clues to release the dials.")) +
      "</p></div></div>";
  }

  function cartTotal() {
    return gameState.cartItems.reduce(function (total, id) {
      var item = shopItems.find(function (product) { return product.id === id; });
      return total + (item ? item.price : 0);
    }, 0);
  }

  function renderShopping() {
    var total = cartTotal();
    var remaining = budget - total;
    if (gameState.shopComplete) {
      stageContent.innerHTML = stageHeading(5, "A tiny treat, well chosen", "Your pretend shopping trip stayed inside its fictional $100 budget.", "🛍️") +
        '<div class="shopping-reward"><span aria-hidden="true">🍔 ✨ 🛍️</span><p>Food and shopping — two little things that make Samra happy!</p></div>' +
        completionMarkup(5, "Your basket is checked out. The final treasure room is now unlocked.");
      return;
    }
    var items = shopItems.map(function (item) {
      var selected = gameState.cartItems.indexOf(item.id) !== -1;
      return '<button class="shop-item' + (selected ? " is-selected" : "") + '" type="button" data-cart-item="' +
        item.id + '" aria-pressed="' + String(selected) + '"><span class="shop-item-art" aria-hidden="true">' +
        item.icon + "</span><strong>" + item.name + "</strong><span class=\"shop-item-price\">$" + item.price +
        '</span><span class="shop-item-action">' + (selected ? "REMOVE" : "ADD TO BAG") + "</span></button>";
    }).join("");
    stageContent.innerHTML = stageHeading(5, "A $100 little shopping spree", "A pretend budget for a playful challenge—not Samra's actual spending. Choose at least three items and stay within the $100 game budget.", "🛍️") +
      '<div class="shop-layout"><div class="shop-items">' + items + '</div><aside class="shop-receipt" aria-label="Your shopping basket">' +
      '<p class="eyebrow">YOUR PAPER BAG</p><h3>A little basket</h3><div class="shop-totals">' +
      '<div><span>Game budget</span><strong>$100</strong></div><div><span>Selected items</span><strong id="cart-count">' +
      gameState.cartItems.length + "</strong></div><div><span>Total</span><strong id=\"cart-total\">$" + total +
      '</strong></div><div class="shop-remaining"><span>Remaining</span><strong id="cart-remaining">$' + remaining +
      "</strong></div></div><ul class=\"cart-list\">" +
      (gameState.cartItems.length ? gameState.cartItems.map(function (id) {
        var item = shopItems.find(function (product) { return product.id === id; });
        return "<li>" + item.icon + " " + item.name + "<span>$" + item.price + "</span></li>";
      }).join("") : "<li class=\"cart-empty\">Your bag is waiting for its first pick.</li>") +
      "</ul><p class=\"activity-feedback\" id=\"shop-feedback\" aria-live=\"polite\">" +
      (gameState.cartItems.length < 3 ? "Choose at least three items to check out." : "Your basket is within budget—ready when you are.") +
      '</p><button class="quest-button button-primary shop-checkout" type="button" data-action="checkout"' +
      (gameState.cartItems.length < 3 || total > budget ? " disabled" : "") +
      '>CHECK OUT <span aria-hidden="true">↗</span></button></aside></div>';
  }

  function renderFinalTreasure() {
    if (gameState.finalComplete) {
      renderVictory();
      return;
    }
    var dialLabels = ["STUDY", "HOBBY", "TECH INTEREST"];
    var dials = gameState.finalDials.map(function (selectedIndex, index) {
      var selected = combinationOptions[selectedIndex];
      return '<div class="final-dial"><span class="final-dial-label">' + dialLabels[index] +
        '</span><button class="dial-turn" type="button" data-final-dial="' + index +
        '" data-delta="-1" aria-label="Turn the ' + dialLabels[index].toLowerCase() +
        ' wheel backward">−</button><div class="final-dial-window"><span aria-hidden="true">' +
        selected.icon + '</span><small>' + selected.name + '</small></div><button class="dial-turn" type="button" data-final-dial="' +
        index + '" data-delta="1" aria-label="Turn the ' + dialLabels[index].toLowerCase() +
        ' wheel forward">+</button></div>';
    }).join("");
    stageContent.innerHTML = stageHeading(6, "The final little combination", "Turn the three wheels to match your pocket journal: study, hobby, then tech interest.", "🗝️") +
      '<div class="final-puzzle"><div class="final-lock-art" aria-hidden="true">🗝️</div>' +
      '<p class="eyebrow">A TREASURE LOCK BUILT FROM YOUR CLUES</p><div class="final-dials">' + dials +
      '</div><p class="activity-feedback" id="combination-feedback" aria-live="polite">' +
      "The collected clue journal is your key." +
      '</p><button class="quest-button button-primary" type="button" data-action="open-final-treasure">UNLOCK THE TREASURE <span aria-hidden="true">↗</span></button>' +
      '<button class="quest-button button-quiet" type="button" data-action="clear-final-dials">RESET THE WHEELS</button></div>';
  }

  function renderStage(stageId, focus) {
    if (stageId < 1 || stageId > stages.length) return;
    if (stageId > 1 && gameState.completedStages.indexOf(stageId - 1) === -1) {
      showAdventure("map");
      announce("Complete the previous stage to unlock this part of the map.");
      return;
    }
    gameState.currentStage = stageId;
    saveState();
    showAdventure("stage");
    if (stageId === 1) renderMysteryBoxes();
    else if (stageId === 2) renderHiddenObjects();
    else if (stageId === 3) renderScrapbook();
    else if (stageId === 4) renderCyberLock();
    else if (stageId === 5) renderShopping();
    else renderFinalTreasure();
    if (focus !== false) stageContent.focus();
  }

  function nextStage() {
    var current = gameState.currentStage;
    if (gameState.completedStages.indexOf(current) === -1) return;
    if (current === stages.length) {
      renderVictory();
      return;
    }
    renderStage(current + 1);
    scrollToTop();
  }

  function findHiddenObject(id) {
    var item = hiddenObjects.find(function (object) { return object.id === id; });
    if (!item || gameState.foundObjects.indexOf(id) !== -1) return;
    gameState.foundObjects.push(id);
    gameState.lastFoundObject = id;
    gameState.hintedObject = "";
    addClue("object:" + id);
    awardPoints("object-" + id, 15);
    if (gameState.foundObjects.length === hiddenObjects.length) completeStage(2, 35);
    saveState();
    updateHud();
    renderStage(2, false);
    playSound("success");
    announce(item.title + " found. " + item.fact);
  }

  function requestHint() {
    if (gameState.hintsUsed >= 3) return;
    var nextObject = hiddenObjects.find(function (item) {
      return gameState.foundObjects.indexOf(item.id) === -1;
    });
    if (!nextObject) return;
    gameState.hintsUsed += 1;
    gameState.hintedObject = nextObject.id;
    saveState();
    renderStage(2, false);
    announce("Hint: " + nextObject.hint);
  }

  function placeSticker(id, x, y) {
    var sticker = scrapbookStickers.find(function (item) { return item.id === id; });
    if (!sticker || gameState.placedStickers.indexOf(id) !== -1) return;
    var position = defaultStickerPosition(gameState.placedStickers.length);
    gameState.placedStickers.push(id);
    gameState.stickerPositions[id] = {
      x: Math.max(20, Math.min(80, Number.isFinite(x) ? x : position.x)),
      y: Math.max(14, Math.min(86, Number.isFinite(y) ? y : position.y))
    };
    gameState.lastPlacedSticker = id;
    addClue("sticker:" + id);
    awardPoints("scrapbook-sticker-" + id, 12);
    if (gameState.placedStickers.length === scrapbookStickers.length) completeStage(3, 40);
    saveState();
    updateHud();
    renderStage(3, false);
    playSound("success");
    announce(sticker.fact);
  }

  function scrapbookCoordinates(canvas, clientX, clientY) {
    var bounds = canvas.getBoundingClientRect();
    return {
      x: Math.max(20, Math.min(80, (clientX - bounds.left) / bounds.width * 100)),
      y: Math.max(14, Math.min(86, (clientY - bounds.top) / bounds.height * 100))
    };
  }

  function movePlacedSticker(id, x, y, shouldSave) {
    if (gameState.placedStickers.indexOf(id) === -1) return;
    var position = {
      x: Math.max(20, Math.min(80, x)),
      y: Math.max(14, Math.min(86, y))
    };
    gameState.stickerPositions[id] = position;
    var element = stageContent.querySelector('[data-placed-sticker="' + id + '"]');
    if (element) {
      element.style.left = position.x + "%";
      element.style.top = position.y + "%";
    }
    if (shouldSave) saveState();
  }

  function collectLockClue(id) {
    var clue = lockClues.find(function (item) { return item.id === id; });
    if (!clue || gameState.foundLockClues.indexOf(id) !== -1) return;
    gameState.foundLockClues.push(id);
    addClue("lock-clue:" + id);
    awardPoints("lock-clue-" + id, 5);
    lockFeedback = "";
    saveState();
    updateHud();
    renderStage(4, false);
    playSound("success");
    announce(clue.position + " clue collected. " + clue.instruction);
  }

  function turnLockDial(index, delta) {
    if (index < 0 || index >= gameState.lockDigits.length ||
        gameState.foundLockClues.length !== lockClues.length || !delta) return;
    gameState.lockDigits[index] = (gameState.lockDigits[index] + delta + 10) % 10;
    lockFeedback = "";
    saveState();
    renderStage(4, false);
    playSound("soft");
  }

  function unlockCyberLock() {
    if (gameState.foundLockClues.length !== lockClues.length || gameState.lockUnlocked) return;
    if (!gameState.lockDigits.every(function (digit, index) { return digit === lockCode[index]; })) {
      lockFeedback = "The wheels do not line up yet. Revisit the pictured groups and adjust the counts.";
      renderStage(4, false);
      playSound("wrong");
      announce(lockFeedback);
      return;
    }
    gameState.lockUnlocked = true;
    lockFeedback = "";
    awardPoints("cyber-lock-open", 35);
    completeStage(4, 40);
    saveState();
    updateHud();
    renderStage(4, false);
    playSound("success");
  }

  function toggleCartItem(id) {
    var item = shopItems.find(function (product) { return product.id === id; });
    if (!item || gameState.shopComplete) return;
    var selected = gameState.cartItems.indexOf(id);
    if (selected !== -1) {
      gameState.cartItems.splice(selected, 1);
    } else if (cartTotal() + item.price <= budget) {
      gameState.cartItems.push(id);
    } else {
      document.getElementById("shop-feedback").textContent = "That would go over your $100 game budget. Remove an item or choose a smaller treat.";
      playSound("wrong");
      return;
    }
    saveState();
    renderStage(5, false);
    playSound("soft");
  }

  function checkout() {
    if (gameState.cartItems.length < 3 || cartTotal() > budget || gameState.shopComplete) return;
    gameState.shopComplete = true;
    addClue("shopping-happy-place");
    awardPoints("shop-checkout", 40);
    completeStage(5, 35);
    saveState();
    renderStage(5, false);
    playSound("success");
  }

  function turnFinalDial(index, delta) {
    if (gameState.finalComplete || index < 0 || index >= gameState.finalDials.length || !delta) return;
    gameState.finalDials[index] = (gameState.finalDials[index] + delta + combinationOptions.length) % combinationOptions.length;
    saveState();
    renderStage(6, false);
    playSound("soft");
  }

  function openFinalTreasure() {
    if (gameState.finalComplete) return;
    var aligned = gameState.finalDials.every(function (dial, index) {
      return combinationOptions[dial].id === combination[index];
    });
    if (!aligned) {
      document.getElementById("combination-feedback").textContent =
        "The wheels have not aligned. Follow the study, hobby, and tech clues in order.";
      playSound("wrong");
      return;
    }
    gameState.finalComplete = true;
    addClue("final-treasure");
    awardPoints("final-treasure-open", 35);
    completeStage(6, 50);
    saveState();
    updateHud();
    renderVictory();
    playSound("success");
  }

  function resetFinalDials() {
    gameState.finalDials = [0, 0, 0];
    saveState();
    renderStage(6, false);
  }

  function handleStageAction(action) {
    if (action === "continue-stage") nextStage();
    else if (action === "back-map") showAdventure("map");
    else if (action === "hint") requestHint();
    else if (action === "unlock-cyber-lock") unlockCyberLock();
    else if (action === "checkout") checkout();
    else if (action === "open-final-treasure") openFinalTreasure();
    else if (action === "clear-final-dials") resetFinalDials();
  }

  function renderVictory() {
    if (!gameState.finalComplete || gameState.completedStages.length !== stages.length) {
      showAdventure("map");
      return;
    }
    showScreen("victory");
    document.getElementById("victory-score").textContent = String(gameState.score);
    document.getElementById("victory-achievements").innerHTML = badgeCatalog.map(function (badge) {
      return '<div class="victory-badge"><span class="victory-badge-icon" aria-hidden="true">' + badge.icon +
        '</span><span><strong>' + badge.name + "</strong><small>Stage " + badge.id + " complete</small></span></div>";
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
      var drift = (Math.round(Math.random() * 110) - 55) + "px";
      return '<span class="confetti-piece" style="left:' + Math.round(Math.random() * 100) +
        "%;background:" + colors[index % colors.length] + ";animation-delay:" +
        (Math.random() * 2).toFixed(2) + "s;--drift:" + drift + '"></span>';
    }).join("");
    scrollToTop();
    announce("You discovered Samra's Secret World. Every stage is complete.");
  }

  function setPaused(paused) {
    if (adventureScreen.hidden) return;
    if (paused) {
      pausedView = activeView === "pause" ? pausedView : activeView;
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
    if (!window.confirm("Reset all saved progress for Samra's Secret World? This clears opened boxes, clues, points, and achievements.")) return false;
    try {
      window.localStorage.removeItem(storageKey);
      window.localStorage.removeItem(legacyStorageKey);
    } catch (error) {
      storageAvailable = false;
      storageMessage = "The game restarted, but this browser could not clear its saved progress.";
    }
    gameState = defaultState();
    lockFeedback = "";
    scrapbookDrag = null;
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
    if (!button || button.disabled) return;
    renderStage(Number(button.dataset.stage));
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
    var box = event.target.closest("[data-box]");
    if (box) {
      openMysteryBox(box.dataset.box);
      return;
    }
    var object = event.target.closest("[data-object]");
    if (object) {
      findHiddenObject(object.dataset.object);
      return;
    }
    var sticker = event.target.closest("[data-sticker]");
    if (sticker) {
      placeSticker(sticker.dataset.sticker);
      return;
    }
    var lockClue = event.target.closest("[data-lock-clue]");
    if (lockClue) {
      collectLockClue(lockClue.dataset.lockClue);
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
    var cartItem = event.target.closest("[data-cart-item]");
    if (cartItem) {
      toggleCartItem(cartItem.dataset.cartItem);
      return;
    }
    var action = event.target.closest("[data-action]");
    if (action) handleStageAction(action.dataset.action);
  });

  stageContent.addEventListener("pointerdown", function (event) {
    var placedSticker = event.target.closest("[data-placed-sticker]");
    var paletteSticker = event.target.closest("[data-sticker]");
    var canvas = stageContent.querySelector("#scrapbook-canvas");
    if ((!placedSticker && !paletteSticker) || !canvas || event.button !== 0) return;
    var element = placedSticker || paletteSticker;
    if (placedSticker) event.preventDefault();
    element.setPointerCapture(event.pointerId);
    var position = scrapbookCoordinates(canvas, event.clientX, event.clientY);
    scrapbookDrag = {
      id: placedSticker ? placedSticker.dataset.placedSticker : paletteSticker.dataset.sticker,
      pointerId: event.pointerId,
      canvas: canvas,
      source: element,
      fromPalette: Boolean(paletteSticker),
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      position: position,
      preview: null
    };
  });
  stageContent.addEventListener("pointermove", function (event) {
    if (!scrapbookDrag || event.pointerId !== scrapbookDrag.pointerId) return;
    var position = scrapbookCoordinates(scrapbookDrag.canvas, event.clientX, event.clientY);
    scrapbookDrag.position = position;
    if (scrapbookDrag.fromPalette) {
      if (Math.hypot(event.clientX - scrapbookDrag.startX, event.clientY - scrapbookDrag.startY) < 8) return;
      scrapbookDrag.moved = true;
      scrapbookDrag.source.classList.add("is-dragging");
      if (!scrapbookDrag.preview) {
        scrapbookDrag.preview = document.createElement("span");
        scrapbookDrag.preview.className = "scrapbook-drag-preview";
        scrapbookDrag.preview.setAttribute("aria-hidden", "true");
        scrapbookDrag.preview.textContent = scrapbookStickers.find(function (sticker) {
          return sticker.id === scrapbookDrag.id;
        }).icon;
        scrapbookDrag.canvas.appendChild(scrapbookDrag.preview);
      }
      scrapbookDrag.preview.style.left = position.x + "%";
      scrapbookDrag.preview.style.top = position.y + "%";
      return;
    }
    movePlacedSticker(scrapbookDrag.id, position.x, position.y, false);
  });
  function finishStickerDrag(event) {
    if (!scrapbookDrag || event.pointerId !== scrapbookDrag.pointerId) return;
    if (scrapbookDrag.fromPalette) {
      var bounds = scrapbookDrag.canvas.getBoundingClientRect();
      var isOverCanvas = event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      if (scrapbookDrag.preview) scrapbookDrag.preview.remove();
      scrapbookDrag.source.classList.remove("is-dragging");
      var shouldPlace = scrapbookDrag.moved && isOverCanvas && event.type === "pointerup";
      var id = scrapbookDrag.id;
      var position = scrapbookDrag.position;
      scrapbookDrag = null;
      if (shouldPlace) placeSticker(id, position.x, position.y);
      return;
    }
    movePlacedSticker(scrapbookDrag.id, scrapbookDrag.position.x, scrapbookDrag.position.y, true);
    scrapbookDrag = null;
  }
  stageContent.addEventListener("pointerup", finishStickerDrag);
  stageContent.addEventListener("pointercancel", finishStickerDrag);
  stageContent.addEventListener("keydown", function (event) {
    var sticker = event.target.closest("[data-placed-sticker]");
    if (!sticker) return;
    var position = gameState.stickerPositions[sticker.dataset.placedSticker];
    if (!position) return;
    var offsets = {
      ArrowLeft: [-3, 0],
      ArrowRight: [3, 0],
      ArrowUp: [0, -3],
      ArrowDown: [0, 3]
    };
    var offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    movePlacedSticker(sticker.dataset.placedSticker, position.x + offset[0], position.y + offset[1], true);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && activeView === "pause") setPaused(false);
  });

  document.getElementById("profile-food-illustration").innerHTML = foodIllustrationMarkup();
  gameState = loadState();
  updateIntro();
  updateHud();
})();
