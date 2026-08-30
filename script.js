// Animated background particles with multi-neon colors
const generateBackgroundParticles = () => {
  const container = document.getElementById("particlesContainer");
  if (!container) return;
  
  const particleCount = window.innerWidth < 768 ? 35 : 75;
  const colors = ["", "cyan", "pink"];
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    const colorClass = colors[Math.floor(Math.random() * colors.length)];
    particle.className = `particle ${colorClass}`.trim();
    const size = Math.random() * 2.5 + 1;
    const duration = Math.random() * 14 + 8;
    const delay = Math.random() * 6;
    const tx = (Math.random() - 0.5) * 120;
    
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.setProperty("--tx", tx + "px");
    particle.style.animationDuration = duration + "s";
    particle.style.animationDelay = delay + "s";
    particle.style.opacity = Math.random() * 0.7 + 0.3;
    
    container.appendChild(particle);
  }
};

// Animate counter values
const animateCounterValue = (element, target, duration = 600) => {
  if (!element) return;
  const start = parseInt(element.textContent) || 0;
  const range = target - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const interval = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
      element.textContent = target;
      clearInterval(interval);
    } else {
      element.textContent = Math.round(current);
    }
  }, 16);
};

const categories = [
  "Technology",
  "Gaming",
  "Music",
  "Fitness",
  "Sports",
  "Travel",
  "Food",
  "Entertainment",
  "Science",
  "News",
];

const baseScores = Object.fromEntries(categories.map((category) => [category, 20]));

const state = {
  interestScores: { ...baseScores },
  history: Object.fromEntries(categories.map((category) => [category, 0])),
  stats: {
    viewed: 0,
    likes: 0,
    skips: 0,
    comments: 0,
    shares: 0,
    totalWatch: 0,
    longWatches: 0,
  },
  activity: [],
  posts: [],
  recentCategories: [],
  personalization: 0,
  revealShown: false,
  feedNoticeShown: false,
  watchTimers: {},
};

const getStrongestCategory = () =>
  Object.entries(state.interestScores).sort((a, b) => b[1] - a[1])[0];

const renderStatusBar = () => {
  const totalSignals = state.stats.likes + state.stats.comments + state.stats.shares + state.stats.skips + state.stats.longWatches;
  const profile = Math.round(
    Object.values(state.interestScores).reduce((sum, value) => sum + value, 0) / categories.length
  );
  const strongest = getStrongestCategory();
  const prediction = strongest ? strongest[0].toUpperCase() : "BALANCED";
  const feedState = state.personalization > 45 ? "PERSONALIZED" : "BALANCED";

  const signalsEl = document.getElementById("statusSignals");
  const profileEl = document.getElementById("statusProfile");
  const predictionEl = document.getElementById("statusPrediction");
  const feedEl = document.getElementById("statusFeed");

  if (signalsEl) signalsEl.textContent = String(totalSignals);
  if (profileEl) profileEl.textContent = `${profile}%`;
  if (predictionEl) predictionEl.textContent = prediction;
  if (feedEl) feedEl.textContent = feedState;
};

const renderBeforeAfter = () => {
  const slider = document.getElementById("beforeAfterSlider");
  if (!slider) return;

  const values = {
    Gaming: state.interestScores.Gaming,
    Technology: state.interestScores.Technology,
    Music: state.interestScores.Music,
    Fitness: state.interestScores.Fitness,
  };

  const setValue = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${value}%`;
  };

  setValue("beforeAfterGaming", values.Gaming);
  setValue("beforeAfterTech", values.Technology);
  setValue("beforeAfterMusic", values.Music);
  setValue("beforeAfterFitness", values.Fitness);

  const value = Number(slider.value);
  const afterPanel = document.getElementById("afterPanel");
  if (afterPanel) {
    afterPanel.style.width = `${Math.max(30, value)}%`;
  }
};

const formatTime = (date = new Date()) => {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const templates = [
  {
    id: "tech-1",
    category: "Technology",
    username: "NovaLabs",
    initials: "NL",
    text: "We built a compact sensor that can map heat signatures in real time for city infrastructure.",
    likes: 2140,
    comments: 84,
    shares: 31,
    timestamp: "2m ago",
  },
  {
    id: "gaming-1",
    category: "Gaming",
    username: "PixelForge",
    initials: "PF",
    text: "The team is still iterating on a co-op survival game where the environment changes every night.",
    likes: 3920,
    comments: 168,
    shares: 120,
    timestamp: "7m ago",
  },
  {
    id: "music-1",
    category: "Music",
    username: "SonicDrift",
    initials: "SD",
    text: "This demo blends live percussion with modular synth textures and a drifting bassline.",
    likes: 1802,
    comments: 66,
    shares: 28,
    timestamp: "11m ago",
  },
  {
    id: "fitness-1",
    category: "Fitness",
    username: "PeakMotion",
    initials: "PM",
    text: "Three weeks of consistent movement changed our recovery pattern in ways we did not expect.",
    likes: 1540,
    comments: 55,
    shares: 24,
    timestamp: "15m ago",
  },
  {
    id: "sports-1",
    category: "Sports",
    username: "CourtSignals",
    initials: "CS",
    text: "The latest data model is tracking sprint output, recovery, and decision speed across every player.",
    likes: 2430,
    comments: 98,
    shares: 41,
    timestamp: "17m ago",
  },
  {
    id: "travel-1",
    category: "Travel",
    username: "AtlasTrips",
    initials: "AT",
    text: "A slow train route through the northern coast is turning into a new favorite for remote workers.",
    likes: 976,
    comments: 43,
    shares: 12,
    timestamp: "25m ago",
  },
  {
    id: "food-1",
    category: "Food",
    username: "StoveTheory",
    initials: "ST",
    text: "We tested four versions of a single dish and found the texture contrast made all the difference.",
    likes: 1320,
    comments: 47,
    shares: 19,
    timestamp: "30m ago",
  },
  {
    id: "entertainment-1",
    category: "Entertainment",
    username: "ScreenReplay",
    initials: "SR",
    text: "A cult sci-fi series is building a new wave of fandom around its visual language and sound design.",
    likes: 3100,
    comments: 125,
    shares: 67,
    timestamp: "42m ago",
  },
  {
    id: "science-1",
    category: "Science",
    username: "OrbitNotes",
    initials: "ON",
    text: "Researchers are testing a new filter that could reveal subtle atmospheric changes from satellite snapshots.",
    likes: 1860,
    comments: 88,
    shares: 39,
    timestamp: "53m ago",
  },
  {
    id: "news-1",
    category: "News",
    username: "MetroBrief",
    initials: "MB",
    text: "Local officials are discussing a green transit plan with a focus on reducing congestion up to 18 percent.",
    likes: 1290,
    comments: 58,
    shares: 26,
    timestamp: "1h ago",
  },
  {
    id: "gaming-2",
    category: "Gaming",
    username: "SkyRun",
    initials: "SR",
    text: "Players are optimizing routes in an ultra-fast racing sim where one missed drift changes the whole leaderboard.",
    likes: 2870,
    comments: 110,
    shares: 92,
    timestamp: "1h ago",
  },
  {
    id: "tech-2",
    category: "Technology",
    username: "CircuitTide",
    initials: "CT",
    text: "A low-energy chip design is being tested for everyday devices that need constant optimization.",
    likes: 2065,
    comments: 92,
    shares: 29,
    timestamp: "1h ago",
  },
  {
    id: "music-2",
    category: "Music",
    username: "NightLoop",
    initials: "NL",
    text: "The latest release keeps building tension from a single drum pattern and a carefully delayed vocal texture.",
    likes: 1705,
    comments: 78,
    shares: 25,
    timestamp: "1h ago",
  },
  {
    id: "fitness-2",
    category: "Fitness",
    username: "MotionLoop",
    initials: "ML",
    text: "The best-performing plan is surprisingly simple: less noise, more consistency, and better sleep.",
    likes: 1340,
    comments: 64,
    shares: 18,
    timestamp: "2h ago",
  },
  {
    id: "travel-2",
    category: "Travel",
    username: "NorthLine",
    initials: "NL",
    text: "A remote cabin network is becoming a favorite for travelers who want quieter digital detox spots.",
    likes: 830,
    comments: 34,
    shares: 16,
    timestamp: "2h ago",
  },
];

const setupPosts = () => {
  state.posts = templates.map((template) => ({
    ...template,
    recommendation: 0,
    dwellSeconds: 0,
    longWatchRecorded: false,
    seen: false,
  }));
};

const recordActivity = (message) => {
  const item = { time: formatTime(), message };
  state.activity.unshift(item);
  state.activity = state.activity.slice(0, 7);
  const activityLog = document.getElementById("activityLog");
  activityLog.innerHTML = state.activity
    .map(
      (entry) => `
        <div class="activity-item">
          <span class="time">${entry.time}</span>
          <span class="message">${entry.message}</span>
        </div>
      `
    )
    .join("");
};

const calculateRecommendation = (post) => {
  const interestMatch = clamp(Math.round((state.interestScores[post.category] / 100) * 100), 0, 99);
  const pastInteraction = clamp(Math.round((state.history[post.category] / 24) * 100), 0, 99);
  const watchBehavior = clamp(Math.round((Math.min(post.dwellSeconds || 0, 12) / 12) * 100), 0, 99);

  const recommendation = clamp(
    Math.round(interestMatch * 0.52 + pastInteraction * 0.28 + watchBehavior * 0.2),
    0,
    99
  );

  return { interestMatch, pastInteraction, watchBehavior, recommendation };
};

const showToast = (message, type = "default") => {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`.trim();
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 1600);
};

const calculatePersonalization = () => {
  const score = clamp(
    Math.round(
      (state.stats.likes * 6 +
        state.stats.comments * 8 +
        state.stats.shares * 10 +
        state.stats.skips * 2 +
        state.stats.longWatches * 9 +
        state.stats.totalWatch * 2) /
        4
    ),
    0,
    100
  );

  state.personalization = score;
  const value = document.getElementById("personalizationValue");
  const bar = document.getElementById("personalizationBar");
  value.textContent = `${score}%`;
  bar.style.width = `${score}%`;

  const notice = document.getElementById("feedChangeNotice");
  if (score >= 35 && !state.feedNoticeShown) {
    state.feedNoticeShown = true;
    notice.classList.remove("hidden");
    showToast("Your feed is changing.", "warning");
  } else if (score < 35) {
    state.feedNoticeShown = false;
    notice.classList.add("hidden");
  }

  renderStatusBar();
};

const updateDashboard = () => {
  animateCounterValue(document.getElementById("statViewed"), state.stats.viewed);
  animateCounterValue(document.getElementById("statLikes"), state.stats.likes);
  animateCounterValue(document.getElementById("statSkips"), state.stats.skips);
  animateCounterValue(document.getElementById("statComments"), state.stats.comments);
  animateCounterValue(document.getElementById("statShares"), state.stats.shares);
  const averageWatch = Math.max(0, Math.round(state.stats.totalWatch / Math.max(state.stats.viewed, 1)));
  document.getElementById("statWatch").textContent = `${averageWatch}s`;

  calculatePersonalization();

  const interestEntries = Object.entries(state.interestScores).sort((a, b) => b[1] - a[1]);
  const interestList = document.getElementById("interestList");

  interestList.innerHTML = interestEntries
    .map(
      ([category, score]) => `
        <div class="interest-row">
          <span class="interest-name">${category}</span>
          <div class="bar-track"><span class="bar-fill" style="width: ${score}%"></span></div>
          <span class="interest-score">${score}%</span>
        </div>
      `
    )
    .join("");
};

const updateActivity = (message) => {
  recordActivity(message);
};

const stopWatch = (postId) => {
  if (state.watchTimers[postId]) {
    clearInterval(state.watchTimers[postId]);
    delete state.watchTimers[postId];
  }
};

const startWatch = (postId) => {
  stopWatch(postId);
  state.watchTimers[postId] = setInterval(() => {
    const targetPost = state.posts.find((post) => post.id === postId);
    if (!targetPost || targetPost.longWatchRecorded) {
      stopWatch(postId);
      return;
    }

    targetPost.dwellSeconds += 1;
    if (targetPost.dwellSeconds >= 4) {
      targetPost.longWatchRecorded = true;
      stopWatch(postId);
      recordAction(targetPost.category, "longWatch", targetPost.id, true);
    }
  }, 1000);
};

const shouldRevealFinal = () => {
  const interactionTotal =
    state.stats.likes +
    state.stats.comments +
    state.stats.shares +
    state.stats.skips +
    state.stats.longWatches;
  return interactionTotal >= 10 || state.stats.viewed >= 10;
};

const showFinalReveal = () => {
  if (state.revealShown) return;
  state.revealShown = true;

  const strongest = Object.entries(state.interestScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, score], index) => `${String(index + 1).padStart(2, "0")} — ${category} ${score}%`);

  const strongestList = document.getElementById("strongestInterestsList");
  strongestList.innerHTML = strongest.map((item) => `<li>${item}</li>`).join("");

  const signalSummary = document.getElementById("signalSummary");
  signalSummary.innerHTML = `
    <li>${state.stats.likes} Likes</li>
    <li>${state.stats.longWatches} Long Watches</li>
    <li>${state.stats.shares} Shares</li>
    <li>${state.stats.skips} Skips</li>
  `;

  const reveal = document.getElementById("finalReveal");
  reveal.classList.remove("hidden");
  reveal.setAttribute("aria-hidden", "false");
};

const getCategoryGraphic = (category) => {
  const cat = category.toLowerCase();
  if (cat === "technology") {
    return `<div class="media-graphic tech-graphic">
      <svg viewBox="0 0 300 120" preserveAspectRatio="none">
        <path d="M0,60 Q75,10 150,60 T300,60" fill="none" stroke="rgba(0,240,255,0.5)" stroke-width="2" />
        <path d="M0,60 Q75,110 150,60 T300,60" fill="none" stroke="rgba(217,255,74,0.4)" stroke-width="1.5" />
        <circle cx="150" cy="60" r="16" fill="rgba(0,240,255,0.15)" stroke="#00F0FF" stroke-width="2" />
        <circle cx="150" cy="60" r="6" fill="#D9FF4A" />
      </svg>
      <span class="media-label">TECH MATRIX // SIGNAL ACTIVE</span>
    </div>`;
  }
  if (cat === "gaming") {
    return `<div class="media-graphic gaming-graphic">
      <div class="hud-corner top-l"></div><div class="hud-corner bottom-r"></div>
      <div class="crosshair"></div>
      <span class="media-label">GAME ENGINE // 120 FPS HIGH SYNC</span>
    </div>`;
  }
  if (cat === "music") {
    return `<div class="media-graphic music-graphic">
      <div class="eq-bars">
        <span style="height:40%"></span><span style="height:85%"></span><span style="height:100%"></span><span style="height:60%"></span><span style="height:90%"></span><span style="height:50%"></span><span style="height:75%"></span>
      </div>
      <span class="media-label">AUDIO SYNTH // MODULAR SOUNDSCAPE</span>
    </div>`;
  }
  if (cat === "fitness") {
    return `<div class="media-graphic fitness-graphic">
      <svg viewBox="0 0 300 120" preserveAspectRatio="none">
        <path d="M0,60 L60,60 L80,20 L100,100 L120,40 L140,75 L160,60 L300,60" fill="none" stroke="#10B981" stroke-width="2.5" />
      </svg>
      <span class="media-label">BIOMETRIC PULSE // 142 BPM ACTIVE</span>
    </div>`;
  }
  if (cat === "science") {
    return `<div class="media-graphic science-graphic">
      <svg viewBox="0 0 300 120" preserveAspectRatio="none">
        <ellipse cx="150" cy="60" rx="90" ry="30" fill="none" stroke="rgba(0,240,255,0.4)" stroke-width="1.5" />
        <ellipse cx="150" cy="60" rx="30" ry="90" fill="none" stroke="rgba(255,42,133,0.4)" stroke-width="1.5" />
        <circle cx="150" cy="60" r="10" fill="#D9FF4A" />
      </svg>
      <span class="media-label">QUANTUM ORBIT // DATA WAVE</span>
    </div>`;
  }
  return `<div class="media-graphic default-graphic">
    <div class="shimmer-line"></div>
    <span class="media-label">${category.toUpperCase()} CONTENT VECTOR</span>
  </div>`;
};

const triggerSignalPulse = (label, category = "", event = null) => {
  const target = document.body;
  const particle = document.createElement("span");
  particle.className = `signal-particle ${category ? category.toLowerCase().replace(/\s+/g, "-") : ""}`.trim();
  particle.textContent = label;
  
  if (event && event.clientX) {
    particle.style.left = `${event.clientX}px`;
    particle.style.top = `${event.clientY - 20}px`;
  } else {
    particle.style.left = "50%";
    particle.style.top = "40%";
  }
  target.appendChild(particle);

  setTimeout(() => particle.remove(), 1200);
};

const generateFeed = () => {
  const ranked = state.posts
    .map((post) => {
      const categoryScore = state.interestScores[post.category] || 20;
      const repeatBoost = state.history[post.category] || 0;
      const recencyBoost = state.recentCategories.includes(post.category) ? 12 : 0;
      const diversityBias = state.stats.viewed < 6 ? (Math.random() * 18 + 8) : 0;
      const watchBoost = (post.dwellSeconds || 0) * 1.8;
      const score = categoryScore * 0.62 + repeatBoost * 0.75 + recencyBoost + diversityBias + watchBoost;

      return {
        ...post,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);

  const feedPosts = ranked.slice(0, 6);
  state.recentCategories = feedPosts.map((post) => post.category);

  const feedContainer = document.getElementById("feedPosts");
  feedContainer.innerHTML = feedPosts
    .map((post) => {
      const recommendation = calculateRecommendation(post);
      post.recommendation = recommendation.recommendation;
      const categoryClass = post.category.toLowerCase().replace(/\s+/g, "-");
      const strongestCategory = getStrongestCategory();
      const highlightClass = strongestCategory && post.category === strongestCategory[0] ? "feed-highlight" : "";
      const graphicHTML = getCategoryGraphic(post.category);

      return `
        <article class="post-card ${highlightClass}" data-post-id="${post.id}">
          <div class="post-top">
            <div class="profile-info">
              <div class="avatar ${categoryClass}">${post.initials}</div>
              <div class="profile-meta">
                <strong>${post.username}</strong>
                <div class="meta-row">
                  <span>${post.category}</span>
                  <span class="meta-dot"></span>
                  <span class="timestamp">${post.timestamp}</span>
                </div>
              </div>
            </div>
            <div class="recommendation-chip">${recommendation.recommendation}% MATCH</div>
          </div>

          <div class="post-body">
            <p>${post.text}</p>
            <div class="media-placeholder">${graphicHTML}</div>
          </div>

          <div class="post-metrics">
            <span class="metric-block"><span>♥</span><strong>${post.likes}</strong></span>
            <span class="metric-block"><span>💬</span><strong>${post.comments}</strong></span>
            <span class="metric-block"><span>🔁</span><strong>${post.shares}</strong></span>
          </div>

          <div class="post-actions">
            <div class="action-group">
              <button class="action-button like" data-action="like" data-post-id="${post.id}" type="button">❤️ LIKE</button>
              <button class="action-button comment" data-action="comment" data-post-id="${post.id}" type="button">💬 COMMENT</button>
              <button class="action-button share" data-action="share" data-post-id="${post.id}" type="button">🔁 SHARE</button>
              <button class="action-button skip" data-action="skip" data-post-id="${post.id}" type="button">⏭ SKIP</button>
            </div>
            <div class="action-group">
              <button class="why-button" data-action="why" data-post-id="${post.id}" type="button">WHY THIS POST?</button>
            </div>
          </div>

          <div class="recommendation-score">
            <div class="score-line">
              <span>RECOMMENDATION SCORE</span>
              <strong>${recommendation.recommendation}%</strong>
            </div>
            <div class="score-bar"><span style="width: ${recommendation.recommendation}%"></span></div>
            <div class="score-breakdown">
              <div>
                <span>Interest match</span>
                <strong>${recommendation.interestMatch}%</strong>
              </div>
              <div>
                <span>Past interaction</span>
                <strong>${recommendation.pastInteraction}%</strong>
              </div>
              <div>
                <span>Watch behavior</span>
                <strong>${recommendation.watchBehavior}%</strong>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  feedPosts.forEach((post) => {
    const postId = post.id;
    if (!state.watchTimers[postId]) {
      startWatch(postId);
    }
  });
};

const getReasonText = (post) => {
  const interest = state.interestScores[post.category] || 20;
  const history = state.history[post.category] || 0;
  const dwell = post.dwellSeconds || 0;
  const watchShare = Math.min(92, Math.round((dwell / 10) * 100));
  const signals = [
    `${post.category} interest sits at ${interest}%`,
    `You have ${history} signals in ${post.category} from recent behavior`,
    `You watched ${watchShare}% of similar content`,
  ];
  return signals.join(". ");
};

const showWhyThisPost = (postId) => {
  const post = state.posts.find((item) => item.id === postId);
  if (!post) return;

  const description = getReasonText(post);
  const modal = document.getElementById("explanationModal");
  const whyTitle = document.getElementById("whyTitle");
  const whyText = document.getElementById("whyText");

  whyTitle.textContent = `WHY THIS POST? / ${post.category}`;
  whyText.textContent = `Recommended because ${description}. This is a simulated recommendation influenced by your current interest profile, past interactions, and watch behavior.`;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
};

const recordActionFromButton = (postId, actionName) => {
  const targetPost = state.posts.find((post) => post.id === postId);
  if (!targetPost) return;
  stopWatch(postId);
  recordAction(targetPost.category, actionName, postId, false);
};

const recordAction = (category, type, postId, isImplicit = false) => {
  const post = state.posts.find((item) => item.id === postId);

  if (!isImplicit) {
    state.stats.viewed += 1;
  }

  const signalMap = {
    like: "+8 SIGNAL",
    comment: "+10 SIGNAL",
    share: "+12 SIGNAL",
    skip: "-4 SIGNAL",
    longWatch: "+5 SIGNAL",
  };

  triggerSignalPulse(signalMap[type] || "+1 SIGNAL", category);

  if (post && !isImplicit && !post.seen) {
    post.seen = true;
  }

  let signalDelta = 0;
  let message = "";

  switch (type) {
    case "like":
      signalDelta = 8;
      state.stats.likes += 1;
      message = `SIGNAL DETECTED +8 ${category}`;
      break;
    case "comment":
      signalDelta = 10;
      state.stats.comments += 1;
      message = `SIGNAL DETECTED +10 ${category}`;
      break;
    case "share":
      signalDelta = 12;
      state.stats.shares += 1;
      message = `SIGNAL DETECTED +12 ${category}`;
      break;
    case "skip":
      signalDelta = -4;
      state.stats.skips += 1;
      message = `SKIP DETECTED -4 ${category}`;
      break;
    case "longWatch":
      signalDelta = 5;
      state.stats.longWatches += 1;
      state.stats.totalWatch += 4;
      message = `LONG WATCH DETECTED +5 ${category}`;
      break;
    default:
      break;
  }

  state.interestScores[category] = clamp(state.interestScores[category] + signalDelta, 0, 100);
  state.history[category] += Math.max(1, Math.abs(signalDelta));

  if (post && type !== "skip" && !isImplicit) {
    post.likes = type === "like" ? post.likes + 14 : post.likes;
    post.comments = type === "comment" ? post.comments + 7 : post.comments;
    post.shares = type === "share" ? post.shares + 5 : post.shares;
  }

  if (!isImplicit) {
    state.stats.totalWatch += Math.min(3, Math.max(1, Math.round((post?.dwellSeconds || 0) / 2)));
  }

  updateDashboard();

  if (!isImplicit) {
    generateFeed();
    updateActivity(message || `INTEREST UPDATED — ${category}`);
    showToast(message || `INTEREST UPDATED — ${category}`, type === "skip" ? "warning" : "default");
  } else {
    updateActivity(message || `INTEREST UPDATED — ${category}`);
  }

  renderBeforeAfter();

  if (shouldRevealFinal()) {
    showFinalReveal();
  }
};

const createEventHandlers = () => {
  document.getElementById("startExperiment").addEventListener("click", () => {
    const button = document.getElementById("startExperiment");
    const overlay = document.getElementById("observationOverlay");
    button.classList.add("loading");
    button.textContent = "OBSERVATION STARTED";
    overlay.classList.remove("hidden");

    setTimeout(() => {
      overlay.classList.add("hidden");
      document.getElementById("landing").classList.add("hidden");
      document.getElementById("experiment").classList.remove("hidden");
      window.scrollTo({ top: document.getElementById("experiment").offsetTop, behavior: "smooth" });
      triggerSignalPulse("LIVE SIGNAL", "Algorithm");
    }, 800);
  });

  document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("explanationModal").classList.add("hidden");
    document.getElementById("explanationModal").setAttribute("aria-hidden", "true");
  });

  document.getElementById("seeHowItHappened").addEventListener("click", () => {
    document.getElementById("finalReveal").classList.add("hidden");
    document.getElementById("finalLoop").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("explanationModal").addEventListener("click", (event) => {
    if (event.target === document.getElementById("explanationModal")) {
      document.getElementById("explanationModal").classList.add("hidden");
      document.getElementById("explanationModal").setAttribute("aria-hidden", "true");
    }
  });

  const slider = document.getElementById("beforeAfterSlider");
  if (slider) {
    slider.addEventListener("input", () => {
      renderBeforeAfter();
    });
  }

  const resetButton = document.getElementById("resetExperiment");
  if (resetButton) {
    resetButton.addEventListener("click", () => {
      state.interestScores = { ...baseScores };
      state.history = Object.fromEntries(categories.map((category) => [category, 0]));
      state.stats = {
        viewed: 0,
        likes: 0,
        skips: 0,
        comments: 0,
        shares: 0,
        totalWatch: 0,
        longWatches: 0,
      };
      state.activity = [];
      state.recentCategories = [];
      state.personalization = 0;
      state.revealShown = false;
      state.feedNoticeShown = false;
      Object.keys(state.watchTimers).forEach((key) => stopWatch(key));
      state.watchTimers = {};
      const resetButtonEl = document.getElementById("resetExperiment");
      const startButton = document.getElementById("startExperiment");
      const feedNotice = document.getElementById("feedChangeNotice");
      const explanationModal = document.getElementById("explanationModal");
      const finalReveal = document.getElementById("finalReveal");

      if (feedNotice) feedNotice.classList.add("hidden");
      if (explanationModal) {
        explanationModal.classList.add("hidden");
        explanationModal.setAttribute("aria-hidden", "true");
      }
      if (finalReveal) finalReveal.classList.add("hidden");
      if (resetButtonEl) resetButtonEl.textContent = "↻ RESET";
      if (startButton) {
        startButton.textContent = "START THE EXPERIMENT →";
        startButton.classList.remove("loading");
      }
      setupPosts();
      generateFeed();
      updateDashboard();
      renderBeforeAfter();
      renderStatusBar();
      document.getElementById("activityLog").innerHTML = "";
      updateActivity("Experiment reset");
      showToast("Experiment reset.", "warning");
    });
  }

  document.getElementById("feedPosts").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const { action, postId } = button.dataset;
    event.preventDefault();

    if (action === "why") {
      showWhyThisPost(postId);
      return;
    }

    recordActionFromButton(postId, action);
  });
};

const initializeRevealObserver = () => {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((target) => observer.observe(target));
};

const initialize = () => {
  generateBackgroundParticles();
  setupPosts();
  createEventHandlers();
  generateFeed();
  updateDashboard();
  renderStatusBar();
  renderBeforeAfter();
  updateActivity("System initialized");
  updateActivity("Equal interests detected across all categories");
  initializeRevealObserver();
};

initialize();
