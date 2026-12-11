"use strict";

(function () {
  var storageKey = "samra-quest-progress-v1";
  var levelNames = [
    "The Magical Beginning",
    "The Little Thinker",
    "Robot Rescue",
    "Memory Garden",
    "The Final Little Challenge"
  ];
  var avatarNames = {
    star: "Little Star",
    explorer: "Pink Explorer",
    cat: "Curious Cat"
  };
  var achievements = [
    { id: "first-step", level: 1, name: "FIRST STEP", description: "Complete Level 1", icon: "✦" },
    { id: "little-thinker", level: 2, name: "LITTLE THINKER", description: "Complete Level 2", icon: "♡" },
    { id: "robot-friend", level: 3, name: "ROBOT FRIEND", description: "Complete Level 3", icon: "⌘" },
    { id: "memory-master", level: 4, name: "MEMORY MASTER", description: "Complete Level 4", icon: "❀" },
    { id: "samra-explorer", level: 5, name: "SAMRA EXPLORER", description: "Complete all five levels", icon: "✧" }
  ];
  var questions = [
    {
      prompt: "Which part of a computer carries out instructions?",
      answers: ["The monitor", "The CPU", "The keyboard"],
      correct: 1,
      explanation: "The CPU processes instructions and helps the computer carry out tasks."
    },
    {
      prompt: "In basic logic, what is TRUE AND TRUE?",
      answers: ["False", "Neither", "True"],
      correct: 2,
      explanation: "An AND statement is true when both of its parts are true."
    },
    {
      prompt: "Which tool do you use to view webpages online?",
      answers: ["A web browser", "A calculator", "A file folder"],
      correct: 0,
      explanation: "A web browser opens and displays websites."
    },
    {
      prompt: "A program shows an error. What is a helpful first step?",
      answers: ["Delete every file", "Read the error message", "Ignore it and keep clicking"],
      correct: 1,
      explanation: "An error message often gives a clue about what went wrong."
    },
    {
      prompt: "Which is a better way to protect an account?",
      answers: ["Use your first name", "Reuse one short password everywhere", "Use a long, unique password"],
      correct: 2,
      explanation: "A long, unique password is harder to guess and limits reuse."
    }
  ];
  var memorySymbols = [
    { id: "flower", symbol: "✿", name: "flower" },
    { id: "star", symbol: "✦", name: "star" },
    { id: "heart", symbol: "♡", name: "heart" },
    { id: "book", symbol: "📖", name: "book" },
    { id: "robot", symbol: "🤖", name: "robot" },
    { id: "laptop", symbol: "💻", name: "laptop" }
  ];
  var starPositions = [
    { left: "14%", top: "21%" },
    { left: "43%", top: "16%" },
    { left: "74%", top: "30%" },
    { left: "27%", top: "68%" },
    { left: "66%", top: "67%" }
  ];
  var obstacles = new Set(["2,4", "2,3", "4,2", "4,1", "1,1"]);
  var audioContext = null;
  var memoryTimer = null;
  var mismatchTimer = null;
  var memoryState = null;
  var quizIndex = 0;
  var quizAnswered = false;
  var starCount = 0;
  var robotPosition = { x: 0, y: 4 };
  var robotMoves = 0;
  var patternSolved = false;
  var isPaused = false;
  var storageAvailable = true;
  var storageMessage = "";
  var currentLevel = 1;
  var gameState;

  var introScreen = document.getElementById("intro-screen");
  var adventureScreen = document.getElementById("adventure-screen");
  var victoryScreen = document.getElementById("victory-screen");
  var introCharacter = document.getElementById("intro-character");
  var startButton = document.getElementById("start-adventure");
  var freshButton = document.getElementById("start-fresh");
  var saveNote = document.getElementById("save-note");
  var soundToggle = document.getElementById("sound-toggle");
  var soundLabel = document.getElementById("sound-label");
  var scoreValue = document.getElementById("score-value");
  var levelValue = document.getElementById("level-value");
  var levelTitle = document.getElementById("level-title");
  var starsValue = document.getElementById("stars-value");
  var progressLabel = document.getElementById("progress-label");
  var progressTrack = document.getElementById("progress-track");
  var progressFill = document.getElementById("progress-fill");
  var levelNavigation = document.getElementById("level-navigation");
  var achievementStrip = document.getElementById("achievement-strip");
  var gameStage = document.getElementById("game-stage");
  var pausePanel = document.getElementById("pause-panel");
  var pauseButton = document.getElementById("pause-game");
  var liveMessage = document.getElementById("game-live-message");

  function defaultState() {
    return {
      version: 1,
      avatar: "star",
      score: 0,
      starsCollected: 0,
      completedLevels: [],
      unlockedLevel: 1,
      currentLevel: 1,
      achievements: [],
      scored: {},
      sound: true
    };
  }

  function clampInteger(value, minimum, maximum, fallback) {
    var number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.max(minimum, Math.min(maximum, Math.floor(number)));
  }

  function loadState() {
    try {
      var saved = window.localStorage.getItem(storageKey);
      if (!saved) return defaultState();
      var parsed = JSON.parse(saved);
      if (!parsed || parsed.version !== 1) {
        storageMessage = "A fresh adventure is ready to begin.";
        return defaultState();
      }

      var restored = defaultState();
      restored.avatar = Object.prototype.hasOwnProperty.call(avatarNames, parsed.avatar) ? parsed.avatar : "star";
      restored.score = clampInteger(parsed.score, 0, 1000000, 0);
      restored.starsCollected = clampInteger(parsed.starsCollected, 0, 5, 0);
      restored.completedLevels = Array.isArray(parsed.completedLevels)
        ? parsed.completedLevels.filter(function (level) {
          return Number.isInteger(level) && level >= 1 && level <= 5;
        }).filter(function (level, index, list) {
          return list.indexOf(level) === index;
        }).sort()
        : [];
      var nextLevel = restored.completedLevels.length
        ? Math.min(5, Math.max.apply(null, restored.completedLevels) + 1)
        : 1;
      restored.unlockedLevel = Math.max(nextLevel, clampInteger(parsed.unlockedLevel, 1, 5, 1));
      restored.currentLevel = Math.min(restored.unlockedLevel, clampInteger(parsed.currentLevel, 1, 5, 1));
      restored.achievements = Array.isArray(parsed.achievements)
        ? parsed.achievements.filter(function (id) {
          return achievements.some(function (achievement) { return achievement.id === id; });
        })
        : [];
      if (parsed.scored && typeof parsed.scored === "object" && !Array.isArray(parsed.scored)) {
        Object.keys(parsed.scored).forEach(function (key) {
          if (parsed.scored[key] === true) restored.scored[key] = true;
        });
      }
      restored.sound = parsed.sound !== false;
      return restored;
    } catch (error) {
      storageAvailable = false;
      storageMessage = "Progress could not be loaded or saved in this browser. You can still play.";
      return defaultState();
    }
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(gameState));
    } catch (error) {
      storageAvailable = false;
      storageMessage = "Progress saving is unavailable in this browser. You can still play.";
      updateSaveNote();
    }
  }

  function updateSaveNote() {
    if (saveNote) saveNote.textContent = storageMessage;
  }

  function announce(message) {
    liveMessage.textContent = "";
    window.setTimeout(function () {
      liveMessage.textContent = message;
    }, 20);
  }

  function scrollToTop() {
    var behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior: behavior });
  }

  function portraitMarkup(avatar) {
    if (avatar === "explorer") {
      return '<svg viewBox="0 0 100 100" focusable="false"><path d="M25 92q2-22 25-22t25 22" fill="#b85d6d"/><path d="M28 42q0-26 22-26t22 26v14q-1 20-22 21-21-1-22-21z" fill="#eaa2a5" stroke="#9b5361" stroke-width="2.5"/><path d="M22 39q2-22 28-23 23 0 28 17l-15-5-27 4z" fill="#762f3c" stroke="#54212d" stroke-width="2.5" stroke-linejoin="round"/><path d="m48 28 5-7 6 7" fill="#d5aa64" stroke="#54212d" stroke-width="2"/><circle cx="42" cy="52" r="2.5" fill="#54333a"/><circle cx="59" cy="52" r="2.5" fill="#54333a"/><path d="M45 62q6 5 12 0" fill="none" stroke="#54333a" stroke-width="2" stroke-linecap="round"/><circle cx="35" cy="59" r="3" fill="#d67881" opacity=".65"/><circle cx="66" cy="59" r="3" fill="#d67881" opacity=".65"/></svg>';
    }
    if (avatar === "cat") {
      return '<svg viewBox="0 0 100 100" focusable="false"><path d="m24 37 2-23 21 17q4-1 7 0l20-17 3 24q7 9 5 26-4 23-32 24-28-1-32-24-2-15 6-27z" fill="#e9b9b2" stroke="#8d5260" stroke-width="2.5" stroke-linejoin="round"/><path d="m32 25 12 10-17 2zM69 25 56 35l18 2z" fill="#bd7883"/><ellipse cx="39" cy="53" rx="3" ry="4" fill="#54333a"/><ellipse cx="62" cy="53" rx="3" ry="4" fill="#54333a"/><path d="m47 61 4-3 4 3-4 4z" fill="#9d5362"/><path d="M51 65q-4 6-9 2m9-2q4 6 9 2M29 61l12 2m-13 4 12 1m29-7-12 2m13 4-12 1" fill="none" stroke="#8d5260" stroke-width="1.7" stroke-linecap="round"/></svg>';
    }
    return '<svg viewBox="0 0 100 100" focusable="false"><path d="m50 7 12 27 29 3-22 20 7 29-26-15-26 15 7-29L9 37l29-3z" fill="#d2a554" stroke="#9e7438" stroke-width="2.5" stroke-linejoin="round"/><circle cx="42" cy="48" r="2.4" fill="#54333a"/><circle cx="58" cy="48" r="2.4" fill="#54333a"/><path d="M43 57q7 7 14 0" fill="none" stroke="#54333a" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function updateIntro() {
    var selected = document.querySelector(".avatar-option.is-selected");
    if (selected) {
      selected.classList.remove("is-selected");
      selected.setAttribute("aria-pressed", "false");
    }
    var active = document.querySelector('.avatar-option[data-avatar="' + gameState.avatar + '"]');
    if (active) {
      active.classList.add("is-selected");
      active.setAttribute("aria-pressed", "true");
    }
    introCharacter.innerHTML = portraitMarkup(gameState.avatar);
    var hasProgress = gameState.score > 0 || gameState.completedLevels.length > 0;
    startButton.innerHTML = hasProgress
      ? 'CONTINUE ADVENTURE <span aria-hidden="true">↗</span>'
      : 'START ADVENTURE <span aria-hidden="true">↗</span>';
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
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(function () {});
    }
    var notes = kind === "success" ? [523.25, 659.25, 783.99] :
      kind === "soft" ? [659.25] :
        kind === "wrong" ? [196, 174.61] : [587.33, 783.99];
    notes.forEach(function (frequency, index) {
      var startAt = audioContext.currentTime + index * 0.09;
      var oscillator = audioContext.createOscillator();
      var gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.06, startAt + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + 0.21);
    });
  }

  function award(key, points) {
    if (gameState.scored[key]) return false;
    gameState.scored[key] = true;
    gameState.score += points;
    saveState();
    updateHud();
    return true;
  }

  function unlockAchievement(id) {
    if (gameState.achievements.indexOf(id) === -1) {
      gameState.achievements.push(id);
      var unlocked = achievements.find(function (achievement) { return achievement.id === id; });
      if (unlocked) announce(unlocked.name + " achievement unlocked.");
    }
  }

  function updateHud() {
    scoreValue.textContent = String(gameState.score);
    starsValue.textContent = gameState.starsCollected + " / 5";
    levelValue.textContent = String(currentLevel).padStart(2, "0");
    levelTitle.textContent = levelNames[currentLevel - 1];
    progressLabel.textContent = gameState.completedLevels.length + " OF 5 LEVELS";
    var percentage = Math.round(gameState.completedLevels.length / 5 * 100);
    progressFill.style.width = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", String(percentage));
    renderLevelNavigation();
    renderAchievementStrip();
    syncSoundControl();
  }

  function renderLevelNavigation() {
    levelNavigation.innerHTML = levelNames.map(function (name, index) {
      var level = index + 1;
      var completed = gameState.completedLevels.indexOf(level) !== -1;
      var locked = level > gameState.unlockedLevel;
      return '<button class="level-tab' + (level === currentLevel ? " is-current" : "") +
        (completed ? " is-complete" : "") + '" type="button" data-level="' + level + '"' +
        (locked ? " disabled" : "") + (level === currentLevel ? ' aria-current="step"' : "") +
        ' aria-label="Level ' + level + ": " + name + (locked ? ", locked" : completed ? ", completed" : "") + '">' +
        '<span class="level-tab-number">' + (completed ? "✓" : String(level).padStart(2, "0")) +
        '</span><span class="level-tab-name">' + name + '</span></button>';
    }).join("");
  }

  function renderAchievementStrip() {
    achievementStrip.innerHTML = achievements.map(function (achievement) {
      var isUnlocked = gameState.achievements.indexOf(achievement.id) !== -1;
      return '<span class="achievement-chip' + (isUnlocked ? " is-unlocked" : "") +
        '" title="' + achievement.description + '"><span class="achievement-chip-icon" aria-hidden="true">' +
        achievement.icon + '</span>' + achievement.name + '</span>';
    }).join("");
  }

  function setScreen(screen) {
    introScreen.hidden = screen !== "intro";
    adventureScreen.hidden = screen !== "adventure";
    victoryScreen.hidden = screen !== "victory";
  }

  function stopMemoryTimers() {
    if (memoryTimer !== null) {
      window.clearInterval(memoryTimer);
      memoryTimer = null;
    }
    if (mismatchTimer !== null) {
      window.clearTimeout(mismatchTimer);
      mismatchTimer = null;
    }
  }

  function startMemoryTimer() {
    if (memoryTimer !== null || !memoryState || memoryState.complete || isPaused) return;
    memoryTimer = window.setInterval(function () {
      memoryState.seconds += 1;
      var output = document.getElementById("memory-time");
      if (output) output.textContent = formatTime(memoryState.seconds);
    }, 1000);
  }

  function formatTime(seconds) {
    return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  }

  function renderLevel(level) {
    if (level < 1 || level > gameState.unlockedLevel || level > 5) return;
    stopMemoryTimers();
    isPaused = false;
    currentLevel = level;
    gameState.currentLevel = level;
    pausePanel.hidden = true;
    gameStage.hidden = false;
    pauseButton.innerHTML = '<span aria-hidden="true">Ⅱ</span> PAUSE';
    pauseButton.setAttribute("aria-label", "Pause adventure");
    setScreen("adventure");
    saveState();
    updateHud();

    if (level === 1) renderStarLevel();
    if (level === 2) renderQuizLevel();
    if (level === 3) renderRobotLevel();
    if (level === 4) renderMemoryLevel();
    if (level === 5) renderPatternLevel();
    gameStage.focus();
  }

  function levelHeading(kicker, title, description, decoration) {
    return '<div class="level-heading"><div><span class="level-kicker">' + kicker +
      '</span><h2>' + title + '</h2><p>' + description +
      '</p></div><span class="level-decoration" aria-hidden="true">' + decoration + '</span></div>';
  }

  function renderStarLevel() {
    starCount = 0;
    gameStage.innerHTML = levelHeading("LEVEL 01 · THE MAGICAL BEGINNING", "A sky full of little stars",
      "Tap all five floating stars to light up your first little corner of the universe.", "✧") +
      '<div class="star-hunt" aria-label="A little sky with five stars to collect">' +
      starPositions.map(function (position, index) {
        return '<button class="hunt-star" type="button" data-star="' + index +
          '" aria-label="Collect star ' + (index + 1) + '" style="left:' + position.left +
          ";top:" + position.top + '"><span aria-hidden="true">' +
          (index % 2 ? "✧" : "✦") + '</span></button>';
      }).join("") + '<span class="hunt-counter" id="hunt-counter">0 / 5 STARS</span></div>';
  }

  function collectStar(button) {
    if (button.disabled) return;
    button.disabled = true;
    button.classList.add("is-collected");
    starCount += 1;
    var newlyScored = award("level-1-star-" + button.dataset.star, 10);
    if (newlyScored) {
      gameState.starsCollected = Math.min(5, gameState.starsCollected + 1);
      saveState();
      updateHud();
    }
    document.getElementById("hunt-counter").textContent = starCount + " / 5 STARS";
    playSound("soft");
    if (starCount === 5) {
      playSound("success");
      announce("All five stars collected. The first level is complete.");
      completeLevel(1);
    }
  }

  function renderQuizLevel() {
    quizIndex = 0;
    quizAnswered = false;
    drawQuizQuestion();
  }

  function drawQuizQuestion() {
    var question = questions[quizIndex];
    gameStage.innerHTML = levelHeading("LEVEL 02 · THE LITTLE THINKER", "A tiny quiz for curious minds",
      "Pick an answer. You’ll get a little explanation after every question.", "♡") +
      '<div class="quiz-card"><div class="quiz-progress"><span>QUESTION ' +
      (quizIndex + 1) + " OF " + questions.length + '</span><span>+10 POINTS FOR A CORRECT ANSWER</span></div>' +
      '<h3 class="quiz-question" tabindex="-1">' + question.prompt + '</h3><div class="quiz-options">' +
      question.answers.map(function (answer, index) {
        return '<button class="quiz-answer" type="button" data-answer="' + index +
          '"><span class="answer-letter">' + String.fromCharCode(65 + index) +
          "</span>" + answer + "</button>";
      }).join("") +
      '</div><p class="quiz-feedback" id="quiz-feedback" aria-live="polite"></p>' +
      '<button class="quest-button button-primary quiz-next" id="quiz-next" type="button" hidden>' +
      (quizIndex === questions.length - 1 ? "COMPLETE LEVEL" : "NEXT QUESTION") +
      ' <span aria-hidden="true">↗</span></button></div>';
  }

  function answerQuiz(index, button) {
    if (quizAnswered) return;
    quizAnswered = true;
    var question = questions[quizIndex];
    var right = index === question.correct;
    var options = gameStage.querySelectorAll(".quiz-answer");
    options.forEach(function (option, optionIndex) {
      option.disabled = true;
      if (optionIndex === question.correct) option.classList.add("is-correct");
      if (optionIndex === index && !right) option.classList.add("is-incorrect");
    });
    var feedback = document.getElementById("quiz-feedback");
    feedback.textContent = (right ? "That’s right! " : "Not quite. ") + question.explanation;
    feedback.classList.add(right ? "is-correct" : "is-incorrect");
    if (right) {
      award("level-2-question-" + quizIndex, 10);
      playSound("correct");
      announce("Correct answer. " + question.explanation);
    } else {
      playSound("wrong");
      announce("Try another question next. " + question.explanation);
    }
    var next = document.getElementById("quiz-next");
    next.hidden = false;
    next.focus();
    button.setAttribute("aria-pressed", "true");
  }

  function nextQuizQuestion() {
    if (!quizAnswered) return;
    if (quizIndex === questions.length - 1) {
      playSound("success");
      completeLevel(2);
      return;
    }
    quizIndex += 1;
    quizAnswered = false;
    drawQuizQuestion();
    gameStage.querySelector(".quiz-question").focus();
  }

  function renderRobotBoard() {
    var board = document.getElementById("robot-board");
    if (!board) return;
    var cells = "";
    for (var y = 0; y < 5; y += 1) {
      for (var x = 0; x < 6; x += 1) {
        var key = x + "," + y;
        var isPlayer = robotPosition.x === x && robotPosition.y === y;
        var isGoal = x === 5 && y === 0;
        var isObstacle = obstacles.has(key);
        var classes = "robot-cell";
        if (isPlayer) classes += " is-player";
        if (isGoal) classes += " is-goal";
        if (!isPlayer && !isGoal && !isObstacle) classes += " is-path";
        var symbol = isPlayer ? "🤖" : isGoal ? "🌸" : isObstacle ? "🌿" : "";
        var label = isPlayer ? "The robot explorer" : isGoal ? "Flower destination" :
          isObstacle ? "A harmless garden patch" : "Open path";
        cells += '<div class="' + classes + '" role="gridcell" aria-label="' + label + '">' + symbol + "</div>";
      }
    }
    board.innerHTML = cells;
    var moves = document.getElementById("robot-moves");
    if (moves) moves.textContent = "STEPS TAKEN · " + robotMoves;
  }

  function renderRobotLevel() {
    robotPosition = { x: 0, y: 4 };
    robotMoves = 0;
    gameStage.innerHTML = levelHeading("LEVEL 03 · ROBOT RESCUE", "A little robot needs a hand",
      "Guide the robot to the flower. Use the arrow keys or the garden buttons; steer around the leafy patches.", "⚙") +
      '<div class="robot-layout"><div class="robot-board" id="robot-board" role="grid" aria-label="Robot rescue garden, five rows and six columns"></div>' +
      '<div class="robot-instructions"><p>Move one square at a time. The flower is waiting in the top-right corner.</p>' +
      '<span class="robot-moves" id="robot-moves">STEPS TAKEN · 0</span>' +
      '<div class="direction-pad" role="group" aria-label="Robot movement controls">' +
      '<button type="button" data-dir="up" aria-label="Move up">↑</button><button type="button" data-dir="left" aria-label="Move left">←</button>' +
      '<button type="button" data-dir="down" aria-label="Move down">↓</button><button type="button" data-dir="right" aria-label="Move right">→</button></div>' +
      '<button class="quest-button button-quiet restart-path" id="restart-path" type="button">RESTART PATH</button></div></div>';
    renderRobotBoard();
  }

  function moveRobot(direction) {
    var next = { x: robotPosition.x, y: robotPosition.y };
    if (direction === "up") next.y -= 1;
    if (direction === "down") next.y += 1;
    if (direction === "left") next.x -= 1;
    if (direction === "right") next.x += 1;
    if (next.x < 0 || next.x > 5 || next.y < 0 || next.y > 4 || obstacles.has(next.x + "," + next.y)) {
      playSound("wrong");
      announce("That way is blocked. Try another garden path.");
      return;
    }
    robotPosition = next;
    robotMoves += 1;
    playSound("soft");
    renderRobotBoard();
    announce("Robot moved to column " + (robotPosition.x + 1) + ", row " + (robotPosition.y + 1) + ".");
    if (robotPosition.x === 5 && robotPosition.y === 0) {
      award("level-3-rescue", 35);
      playSound("success");
      completeLevel(3);
    }
  }

  function shuffle(items) {
    var result = items.slice();
    for (var index = result.length - 1; index > 0; index -= 1) {
      var swap = Math.floor(Math.random() * (index + 1));
      var current = result[index];
      result[index] = result[swap];
      result[swap] = current;
    }
    return result;
  }

  function renderMemoryLevel() {
    memoryState = {
      cards: shuffle(memorySymbols.concat(memorySymbols)),
      first: null,
      second: null,
      locked: false,
      matched: new Set(),
      moves: 0,
      seconds: 0,
      complete: false
    };
    gameStage.innerHTML = levelHeading("LEVEL 04 · MEMORY GARDEN", "A little garden of pairs",
      "Turn over two cards at a time and find the six matching pairs. Take your time.", "❀") +
      '<div class="memory-tools"><span>MOVES · <strong id="memory-moves">0</strong></span>' +
      '<span>TIME · <strong id="memory-time">00:00</strong></span><span>PAIRS · <strong id="memory-pairs">0 / 6</strong></span></div>' +
      '<div class="memory-grid" id="memory-grid" role="group" aria-label="Twelve cards in the memory garden">' +
      memoryState.cards.map(function (card, index) {
        return '<button class="memory-card" type="button" data-card="' + index +
          '" aria-label="Hidden card ' + (index + 1) + '"></button>';
      }).join("") + "</div>";
    startMemoryTimer();
  }

  function flipMemoryCard(button) {
    var cardIndex = Number(button.dataset.card);
    var card = memoryState.cards[cardIndex];
    if (memoryState.locked || memoryState.matched.has(card.id) || cardIndex === memoryState.first) return;
    button.classList.add("is-flipped");
    button.textContent = card.symbol;
    button.setAttribute("aria-label", "Face-up card: " + card.name);
    playSound("soft");
    if (memoryState.first === null) {
      memoryState.first = cardIndex;
      return;
    }
    memoryState.second = cardIndex;
    memoryState.moves += 1;
    document.getElementById("memory-moves").textContent = String(memoryState.moves);
    var firstCard = memoryState.cards[memoryState.first];
    if (firstCard.id === card.id) {
      memoryState.matched.add(card.id);
      gameStage.querySelectorAll('.memory-card[data-card="' + memoryState.first + '"], .memory-card[data-card="' + cardIndex + '"]').forEach(function (matchedCard) {
        matchedCard.classList.add("is-matched");
        matchedCard.disabled = true;
        matchedCard.setAttribute("aria-label", "Matched " + card.name);
      });
      award("level-4-pair-" + card.id, 5);
      playSound("correct");
      memoryState.first = null;
      memoryState.second = null;
      document.getElementById("memory-pairs").textContent = memoryState.matched.size + " / 6";
      announce("A match. " + memoryState.matched.size + " of 6 pairs found.");
      if (memoryState.matched.size === memorySymbols.length) {
        memoryState.complete = true;
        stopMemoryTimers();
        playSound("success");
        completeLevel(4);
      }
      return;
    }
    memoryState.locked = true;
    mismatchTimer = window.setTimeout(function () {
      [memoryState.first, memoryState.second].forEach(function (index) {
        var unmatched = gameStage.querySelector('.memory-card[data-card="' + index + '"]');
        if (!unmatched) return;
        unmatched.classList.remove("is-flipped");
        unmatched.textContent = "";
        unmatched.setAttribute("aria-label", "Hidden card " + (index + 1));
      });
      memoryState.first = null;
      memoryState.second = null;
      memoryState.locked = false;
      mismatchTimer = null;
    }, 720);
  }

  function renderPatternLevel() {
    patternSolved = false;
    gameStage.innerHTML = levelHeading("LEVEL 05 · THE FINAL LITTLE CHALLENGE", "A pattern to remember",
      "Look closely at the sequence, then hide it and choose what comes next.", "✧") +
      '<div class="pattern-puzzle"><p class="pattern-instruction" id="pattern-instruction">Remember the little rhythm before it disappears.</p>' +
      '<div class="pattern-sequence" id="pattern-sequence" aria-label="Flower, star, flower, star, flower">🌷 <span>✦</span> 🌷 <span>✦</span> 🌷</div>' +
      '<button class="quest-button button-primary" id="pattern-ready" type="button">I’VE MEMORIZED IT <span aria-hidden="true">↗</span></button>' +
      '<div class="pattern-options" id="pattern-options" hidden>' +
      '<button class="pattern-choice" type="button" data-pattern-choice="star" aria-label="Star">✦</button>' +
      '<button class="pattern-choice" type="button" data-pattern-choice="flower" aria-label="Flower">🌷</button>' +
      '<button class="pattern-choice" type="button" data-pattern-choice="heart" aria-label="Heart">♡</button></div>' +
      '<p class="pattern-feedback" id="pattern-feedback" aria-live="polite"></p></div>';
  }

  function answerPattern(button) {
    if (patternSolved) return;
    var right = button.dataset.patternChoice === "star";
    if (!right) {
      button.classList.add("is-incorrect");
      document.getElementById("pattern-feedback").textContent = "Not quite—think about the alternating shapes.";
      playSound("wrong");
      return;
    }
    patternSolved = true;
    button.classList.add("is-correct");
    gameStage.querySelectorAll(".pattern-choice").forEach(function (choice) { choice.disabled = true; });
    document.getElementById("pattern-feedback").textContent = "Yes! The flower and star alternate. You remembered the pattern.";
    award("level-5-pattern", 50);
    playSound("success");
    announce("Pattern solved. The whole adventure is complete.");
    completeLevel(5);
  }

  function completeLevel(level) {
    if (gameState.completedLevels.indexOf(level) === -1) {
      gameState.completedLevels.push(level);
      gameState.completedLevels.sort();
    }
    gameState.unlockedLevel = Math.max(gameState.unlockedLevel, Math.min(5, level + 1));
    unlockAchievement(achievements[level - 1].id);
    award("level-" + level + "-completion", 15);
    if (level === 5) {
      unlockAchievement("samra-explorer");
      gameState.currentLevel = 5;
      currentLevel = 5;
      saveState();
      renderVictory();
      return;
    }
    currentLevel = level + 1;
    gameState.currentLevel = currentLevel;
    saveState();
    updateHud();
    var nextName = levelNames[level];
    gameStage.innerHTML = '<div class="level-complete"><span class="complete-flower" aria-hidden="true">✿</span>' +
      '<p class="eyebrow">LEVEL ' + String(level).padStart(2, "0") + ' COMPLETE</p>' +
      '<h2>Lovely work,<br><em>little explorer.</em></h2>' +
      '<p>You collected a little more curiosity on the way. Your next chapter is ' + nextName + '.</p>' +
      '<button class="quest-button button-primary" id="continue-level" type="button">CONTINUE ADVENTURE <span aria-hidden="true">↗</span></button></div>';
    gameStage.focus();
  }

  function renderVictory() {
    stopMemoryTimers();
    isPaused = false;
    setScreen("victory");
    document.getElementById("victory-score").textContent = String(gameState.score);
    document.getElementById("victory-achievements").innerHTML = achievements.map(function (achievement) {
      return '<div class="victory-badge"><span class="victory-badge-icon" aria-hidden="true">' + achievement.icon +
        '</span><span><strong>' + achievement.name + '</strong><small>' + achievement.description + '</small></span></div>';
    }).join("");
    var confetti = document.getElementById("victory-confetti");
    var colors = ["#762f3c", "#d4a9a2", "#d7b26f", "#9aa58d", "#e7cbd0"];
    confetti.innerHTML = Array.from({ length: 34 }).map(function (_, index) {
      var drift = (Math.round(Math.random() * 110) - 55) + "px";
      return '<span class="confetti-piece" style="left:' + Math.round(Math.random() * 100) +
        "%;background:" + colors[index % colors.length] + ";animation-delay:" +
        (Math.random() * 3).toFixed(2) + "s;--drift:" + drift + '"></span>';
    }).join("");
    saveState();
    playSound("success");
    announce("You did it! All five levels are complete. Congratulations, Explorer.");
    scrollToTop();
  }

  function setPaused(paused) {
    if (adventureScreen.hidden || currentLevel < 1 || currentLevel > 5) return;
    isPaused = paused;
    gameStage.hidden = paused;
    pausePanel.hidden = !paused;
    pauseButton.innerHTML = paused ? '<span aria-hidden="true">▶</span> RESUME' : '<span aria-hidden="true">Ⅱ</span> PAUSE';
    pauseButton.setAttribute("aria-label", paused ? "Resume adventure" : "Pause adventure");
    if (paused) {
      if (memoryTimer !== null) {
        window.clearInterval(memoryTimer);
        memoryTimer = null;
      }
      document.getElementById("resume-game").focus();
      announce("Adventure paused.");
    } else {
      if (currentLevel === 4) startMemoryTimer();
      gameStage.focus();
      announce("Adventure resumed.");
    }
  }

  function resetAdventure(beginImmediately) {
    stopMemoryTimers();
    var avatar = gameState.avatar;
    var sound = gameState.sound;
    gameState = defaultState();
    gameState.avatar = avatar;
    gameState.sound = sound;
    currentLevel = 1;
    isPaused = false;
    saveState();
    updateIntro();
    if (beginImmediately) renderLevel(1);
    else setScreen("intro");
  }

  document.querySelectorAll(".avatar-option").forEach(function (button) {
    button.addEventListener("click", function () {
      gameState.avatar = button.dataset.avatar;
      updateIntro();
      saveState();
      playSound("soft");
    });
  });

  startButton.addEventListener("click", function () {
    if (gameState.completedLevels.length === 5) {
      renderVictory();
      return;
    }
    renderLevel(gameState.currentLevel);
    playSound("success");
  });

  freshButton.addEventListener("click", function () {
    resetAdventure(true);
    playSound("success");
  });

  soundToggle.addEventListener("click", function () {
    gameState.sound = !gameState.sound;
    syncSoundControl();
    saveState();
    if (gameState.sound) playSound("soft");
  });

  levelNavigation.addEventListener("click", function (event) {
    var button = event.target.closest("[data-level]");
    if (!button || button.disabled) return;
    renderLevel(Number(button.dataset.level));
  });

  document.getElementById("pause-game").addEventListener("click", function () {
    setPaused(!isPaused);
  });
  document.getElementById("resume-game").addEventListener("click", function () {
    setPaused(false);
  });
  document.getElementById("restart-game").addEventListener("click", function () {
    resetAdventure(false);
    playSound("soft");
    scrollToTop();
  });
  document.getElementById("replay-game").addEventListener("click", function () {
    resetAdventure(true);
    playSound("success");
    scrollToTop();
  });

  gameStage.addEventListener("click", function (event) {
    var star = event.target.closest("[data-star]");
    if (star) {
      collectStar(star);
      return;
    }
    var answer = event.target.closest("[data-answer]");
    if (answer) {
      answerQuiz(Number(answer.dataset.answer), answer);
      return;
    }
    var quizNext = event.target.closest("#quiz-next");
    if (quizNext) {
      nextQuizQuestion();
      return;
    }
    var direction = event.target.closest("[data-dir]");
    if (direction) {
      moveRobot(direction.dataset.dir);
      return;
    }
    if (event.target.closest("#restart-path")) {
      robotPosition = { x: 0, y: 4 };
      robotMoves = 0;
      renderRobotBoard();
      announce("Robot returned to the starting point.");
      return;
    }
    var memoryCard = event.target.closest("[data-card]");
    if (memoryCard) {
      flipMemoryCard(memoryCard);
      return;
    }
    if (event.target.closest("#pattern-ready")) {
      document.getElementById("pattern-sequence").hidden = true;
      document.getElementById("pattern-ready").hidden = true;
      document.getElementById("pattern-instruction").textContent = "Which shape comes next in the pattern you just saw?";
      document.getElementById("pattern-options").hidden = false;
      document.querySelector(".pattern-choice").focus();
      announce("Sequence hidden. Choose the next shape.");
      return;
    }
    var patternChoice = event.target.closest("[data-pattern-choice]");
    if (patternChoice) {
      answerPattern(patternChoice);
      return;
    }
    if (event.target.closest("#continue-level")) {
      renderLevel(currentLevel);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (adventureScreen.hidden || isPaused || gameStage.hidden || currentLevel !== 3) return;
    var directionByKey = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right"
    };
    var direction = directionByKey[event.key];
    if (!direction) return;
    event.preventDefault();
    moveRobot(direction);
  });

  gameState = loadState();
  currentLevel = gameState.currentLevel;
  updateIntro();
})();
