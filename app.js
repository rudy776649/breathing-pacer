(() => {
  const LANG = (document.documentElement.lang || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  const fmt1 = (n) => (Math.round(n * 10) / 10).toString();

  const T = {
    zh: {
      start: "开始", pause: "暂停", resume: "继续", again: "再来一次",
      ready: "准备", tapStart: "点击开始", tapResume: "点击继续", paused: "暂停",
      inhale: "吸气", exhale: "呼气", hold: "停", done: "完成", doneHint: "正常呼吸一会儿",
      sec: (n) => n + " 秒", rate: (n) => fmt1(n) + " 次/分", min: (n) => n + " 分钟",
      presets: ["从现在慢慢降（14→8）", "轻松入门（10 次/分）", "共振 吸4 呼6", "延长呼气 吸4 呼8"],
      phases: (c) => `吸 <b>${fmt1(c.inh)}</b> 秒 · 呼 <b>${fmt1(c.ex)}</b> 秒` + (c.pause ? ` · 停 <b>${fmt1(c.pause)}</b> 秒` : ""),
      planFixed: (s, d) => `全程 <b>${fmt1(s.targetRate)}</b> 次/分：${d}。`,
      planRamp: (s, a, b) => `前 <b>${fmt1(s.duration * 0.6)}</b> 分钟从 <b>${fmt1(s.startRate)}</b> 次/分慢慢变到 <b>${fmt1(s.targetRate)}</b> 次/分，之后保持。<br>开始：${a}<br>最后：${b}`,
      summary: (t, n, r) => `练习了 ${t}，共 ${n} 次呼吸，最后的频率是 ${fmt1(r)} 次/分。`,
    },
    en: {
      start: "Start", pause: "Pause", resume: "Resume", again: "Go again",
      ready: "Ready", tapStart: "Press start", tapResume: "Press resume", paused: "Paused",
      inhale: "Breathe in", exhale: "Breathe out", hold: "Rest", done: "Done", doneHint: "Breathe normally for a bit",
      sec: (n) => n + "s", rate: (n) => fmt1(n) + " /min", min: (n) => n + " min",
      presets: ["Ease down (14→8)", "Easy start (10/min)", "Resonance 4 in · 6 out", "Long exhale 4 in · 8 out"],
      phases: (c) => `in <b>${fmt1(c.inh)}</b>s · out <b>${fmt1(c.ex)}</b>s` + (c.pause ? ` · rest <b>${fmt1(c.pause)}</b>s` : ""),
      planFixed: (s, d) => `Steady <b>${fmt1(s.targetRate)}</b> breaths/min: ${d}.`,
      planRamp: (s, a, b) => `Over the first <b>${fmt1(s.duration * 0.6)}</b> min, ease from <b>${fmt1(s.startRate)}</b> to <b>${fmt1(s.targetRate)}</b> breaths/min, then hold.<br>Start: ${a}<br>End: ${b}`,
      summary: (t, n, r) => `You practised for ${t}: ${n} breaths, ending at ${fmt1(r)} breaths/min.`,
    },
  }[LANG];

  const $ = (id) => document.getElementById(id);
  const KEYS = ["startRate", "targetRate", "duration", "ratio", "pause"];
  const inputs = {
    startRate: $("startRate"), targetRate: $("targetRate"), duration: $("duration"),
    ratio: $("ratio"), pause: $("pause"), sound: $("sound"),
  };
  const PRESETS = [
    { startRate: 14, targetRate: 8, duration: 5, ratio: 60, pause: 0.5 },
    { startRate: 10, targetRate: 10, duration: 5, ratio: 55, pause: 0 },
    { startRate: 6, targetRate: 6, duration: 10, ratio: 60, pause: 0 },
    { startRate: 5, targetRate: 5, duration: 3, ratio: 65, pause: 0.5 },
  ];
  const DEFAULT_PRESET = 2; // resonance: 4 s in, 6 s out
  // v2: sound on and the resonance preset by default; the new key lets earlier visitors pick up that default.
  const STORE_KEY = "breathing-pacer-settings-v2";

  // ---------- settings ----------
  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { saved = null; }
    const s = Object.assign({}, PRESETS[DEFAULT_PRESET], { sound: true }, saved || {});
    for (const k of KEYS) inputs[k].value = s[k];
    inputs.sound.checked = !!s.sound;
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(settings())); } catch (e) { /* storage unavailable */ }
  }
  function settings() {
    return {
      startRate: +inputs.startRate.value, targetRate: +inputs.targetRate.value,
      duration: +inputs.duration.value, ratio: +inputs.ratio.value,
      pause: +inputs.pause.value, sound: inputs.sound.checked,
    };
  }
  const mmss = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

  // Rate eases linearly from start to target over the first 60% of the session, then holds.
  function rateAt(elapsed, s) {
    const ramp = s.duration * 60 * 0.6;
    if (s.startRate === s.targetRate || ramp <= 0) return s.targetRate;
    return s.startRate + (s.targetRate - s.startRate) * Math.min(1, elapsed / ramp);
  }
  function cycleFor(rate, s) {
    const period = 60 / rate;
    const pause = Math.min(s.pause, period * 0.3);
    const active = period - pause;
    const ex = active * (s.ratio / 100);
    return { inh: active - ex, ex, pause, period, rate };
  }

  function renderSettings() {
    const s = settings();
    $("oStart").textContent = T.rate(s.startRate);
    $("oTarget").textContent = T.rate(s.targetRate);
    $("oDur").textContent = T.min(s.duration);
    $("oRatio").textContent = s.ratio + "%";
    $("oPause").textContent = T.sec(s.pause);
    const a = T.phases(cycleFor(s.startRate, s)), b = T.phases(cycleFor(s.targetRate, s));
    $("plan").innerHTML = s.startRate === s.targetRate ? T.planFixed(s, b) : T.planRamp(s, a, b);
    document.querySelectorAll(".chip").forEach((el, i) => {
      const match = KEYS.every((k) => +PRESETS[i][k] === +s[k]);
      el.setAttribute("aria-pressed", match ? "true" : "false");
    });
  }

  PRESETS.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = T.presets[i];
    b.addEventListener("click", () => {
      for (const k of KEYS) inputs[k].value = p[k];
      renderSettings(); save();
    });
    $("presets").appendChild(b);
  });
  Object.values(inputs).forEach((el) => el.addEventListener("input", () => { renderSettings(); save(); }));

  // ---------- sound ----------
  let audio = null;
  function ensureAudio() {
    if (!audio) { try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audio = null; } }
    if (audio && audio.state === "suspended") audio.resume().catch(() => {});
  }
  function tone(freq) {
    if (!inputs.sound.checked || !audio) return;
    const t = audio.currentTime;
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.07, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 1);
  }
  inputs.sound.addEventListener("change", () => { if (inputs.sound.checked) ensureAudio(); });

  // ---------- wake lock ----------
  let wakeLock = null;
  async function lockScreen() {
    try { if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen"); } catch (e) { wakeLock = null; }
  }
  function unlockScreen() { try { wakeLock && wakeLock.release(); } catch (e) {} wakeLock = null; }
  document.addEventListener("visibilitychange", () => { if (state === "running" && document.visibilityState === "visible") lockScreen(); });

  // ---------- session ----------
  const orb = $("orb"), wrap = $("orbWrap"), ringBar = $("ringBar");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let state = "idle"; // idle | running | paused | done
  let runStart = 0, elapsedBefore = 0, cycleStart = 0, cycle = null, breaths = 0, lastPhase = "", raf = 0;
  const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const MIN = 0.55, MAX = 1;

  const elapsedNow = () => elapsedBefore + (state === "running" ? (performance.now() - runStart) / 1000 : 0);

  function setPhase(phase, label) {
    wrap.dataset.phase = phase;
    $("phase").textContent = label;
    if (phase !== lastPhase) {
      if (phase === "inhale") tone(440);
      if (phase === "exhale") tone(330);
      lastPhase = phase;
    }
  }

  function frame() {
    if (state !== "running") return;
    const s = settings();
    const total = s.duration * 60;
    const e = elapsedNow();

    if (!cycle) { cycleStart = 0; cycle = cycleFor(rateAt(0, s), s); breaths = 1; }
    while (e >= cycleStart + cycle.period) {
      cycleStart += cycle.period;
      if (cycleStart >= total) { finish(); return; }
      cycle = cycleFor(rateAt(cycleStart, s), s);
      breaths++;
    }

    const p = e - cycleStart;
    let scale, left;
    if (p < cycle.inh) {
      setPhase("inhale", T.inhale);
      scale = MIN + (MAX - MIN) * ease(p / cycle.inh);
      left = cycle.inh - p;
    } else if (p < cycle.inh + cycle.ex) {
      setPhase("exhale", T.exhale);
      scale = MAX - (MAX - MIN) * ease((p - cycle.inh) / cycle.ex);
      left = cycle.inh + cycle.ex - p;
    } else {
      setPhase("hold", T.hold);
      scale = MIN;
      left = cycle.period - p;
    }
    if (!reduceMotion) orb.style.transform = `scale(${scale.toFixed(4)})`;
    $("count").textContent = T.sec(Math.ceil(left - 0.05));

    $("sRate").textContent = fmt1(cycle.rate);
    $("sElapsed").textContent = mmss(e);
    $("sLeft").textContent = mmss(total - e);
    $("sBreaths").textContent = breaths;
    ringBar.setAttribute("stroke-dasharray", `${Math.min(100, (e / total) * 100).toFixed(2)} 100`);

    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (inputs.sound.checked) ensureAudio();
    if (state === "idle" || state === "done") clearSession();
    state = "running";
    runStart = performance.now();
    $("startBtn").textContent = T.pause;
    $("summary").textContent = "";
    lockScreen();
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    elapsedBefore = elapsedNow();
    state = "paused";
    cancelAnimationFrame(raf);
    $("startBtn").textContent = T.resume;
    setPhase("hold", T.paused);
    $("count").textContent = T.tapResume;
    unlockScreen();
  }
  function finish() {
    const s = settings();
    const done = Math.min(elapsedNow(), s.duration * 60);
    const finalRate = cycle ? cycle.rate : s.targetRate;
    if (state === "running") elapsedBefore = done;
    state = "done";
    cancelAnimationFrame(raf);
    unlockScreen();
    orb.style.transform = "";
    setPhase("idle", T.done);
    $("count").textContent = T.doneHint;
    $("startBtn").textContent = T.again;
    ringBar.setAttribute("stroke-dasharray", "100 100");
    $("sLeft").textContent = "0:00";
    $("summary").textContent = T.summary(mmss(done), breaths, finalRate);
  }
  function clearSession() {
    cancelAnimationFrame(raf);
    elapsedBefore = 0; cycle = null; breaths = 0; lastPhase = "";
  }
  function reset() {
    clearSession();
    state = "idle";
    unlockScreen();
    orb.style.transform = "";
    setPhase("idle", T.ready);
    $("count").textContent = T.tapStart;
    $("startBtn").textContent = T.start;
    ringBar.setAttribute("stroke-dasharray", "0 100");
    $("sRate").textContent = "—"; $("sElapsed").textContent = "0:00"; $("sLeft").textContent = "—"; $("sBreaths").textContent = "0";
    $("summary").textContent = "";
  }

  $("startBtn").addEventListener("click", () => (state === "running" ? pause() : start()));
  $("stopBtn").addEventListener("click", () => (state === "running" || state === "paused" ? finish() : reset()));

  load();
  renderSettings();
  reset();
})();
