var GS = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../.claude/mods/gavin-status/hooks/lines.ts
  var lines_exports = {};
  __export(lines_exports, {
    CARD: () => CARD,
    FUN_LINES: () => FUN_LINES,
    STYLES: () => STYLES,
    buildInfo: () => buildInfo,
    buildRows: () => buildRows,
    burstSvg: () => burstSvg,
    goodnessColor: () => goodnessColor,
    gradient: () => gradient,
    hash: () => hash,
    lighten: () => lighten,
    prettyModel: () => prettyModel,
    rng: () => rng,
    shortDir: () => shortDir,
    wordmarkSvg: () => wordmarkSvg,
    xterm256: () => xterm256
  });
  var RED = "error";
  var GREEN = "success";
  var YELLOW = "warning";
  var CYAN = "#11a8cd";
  var WHITE = "text";
  var PALETTE_256 = [
    196,
    202,
    208,
    214,
    220,
    226,
    190,
    154,
    118,
    82,
    46,
    48,
    51,
    87,
    123,
    45,
    39,
    33,
    27,
    21,
    57,
    93,
    129,
    165,
    201,
    207,
    213,
    198,
    204,
    171,
    105,
    141
  ];
  var FACES = [
    "(\u25D5\u203F\u25D5)",
    "\u0295\u2022\u1D25\u2022\u0294",
    "(\uFFE3\u03C9\uFFE3)",
    "(\u2310\u25A0_\u25A0)",
    "(^\u25BD^)",
    "(\xAC\u203F\xAC)",
    "(\u25CF'\u25E1'\u25CF)",
    "(\u1D54\u1D25\u1D54)",
    "(\u2565_\u2565)",
    "(\u25E0\u203F\u25E0)",
    "(\xF3\u203F\xF2,)",
    "(\u25D1\u203F\u25D1)",
    "(-\u203F-)",
    "(\u273F\u25E0\u203F\u25E0)",
    "\xAF\\_(\u30C4)_/\xAF",
    "(\u256F\xB0\u25A1\xB0\uFF09\u256F",
    "(\u3065\uFF61\u25D5\u203F\u25D5\uFF61)\u3065",
    "(\u0298\u15E9\u0298')",
    "(\u0298\u203F\u0298)",
    "(\uFF89\u25D5\u30EE\u25D5)\uFF89"
  ];
  var PHRASES = [
    "You got this!",
    "Keep shipping!",
    "Almost there!",
    "Crushing it today",
    "One commit closer",
    "Smooth sailing ahead",
    "Great things coming",
    "Stay awesome",
    "Code on, legend",
    "Ship it with pride",
    "Future you says thanks",
    "Onward and upward",
    "Progress, not perfection",
    "You're on fire",
    "Keep the streak alive",
    "Big things, small steps",
    "Chin up, champion",
    "Victory lap incoming",
    "Nailing it",
    "Making moves",
    "Unstoppable today",
    "Bright side: it compiles"
  ];
  var GAVIN = [
    "  \u2588\u2588\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2557   \u2588\u2588\u2557\u2588\u2588\u2557\u2588\u2588\u2588\u2557  \u2588\u2588\u2557",
    " \u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2551",
    " \u2588\u2588\u2551  \u2588\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2551\u2588\u2588\u2554\u2588\u2588\u2557\u2588\u2588\u2551",
    " \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D\u2588\u2588\u2551\u2588\u2588\u2551\u255A\u2588\u2588\u2588\u2588\u2551",
    " \u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551  \u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2588\u2554\u255D \u2588\u2588\u2551\u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2551",
    "  \u255A\u2550\u2550\u2550\u2550\u2550\u255D \u255A\u2550\u255D  \u255A\u2550\u255D  \u255A\u2550\u2550\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u2550\u255D"
  ];
  var PARTY = [
    "\u2588\u2588\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2557   \u2588\u2588\u2557",
    "\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u255A\u2550\u2550\u2588\u2588\u2554\u2550\u2550\u255D\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D",
    "\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D   \u2588\u2588\u2551    \u255A\u2588\u2588\u2588\u2588\u2554\u255D ",
    "\u2588\u2588\u2554\u2550\u2550\u2550\u255D \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557   \u2588\u2588\u2551     \u255A\u2588\u2588\u2554\u255D  ",
    "\u2588\u2588\u2551     \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2551   \u2588\u2588\u2551      \u2588\u2588\u2551   ",
    "\u255A\u2550\u255D     \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D   \u255A\u2550\u255D      \u255A\u2550\u255D   "
  ];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  function xterm256(code) {
    const levels = [0, 95, 135, 175, 215, 255];
    const i = code - 16;
    return hex(levels[Math.floor(i / 36)] ?? 0, levels[Math.floor(i / 6) % 6] ?? 0, levels[i % 6] ?? 0);
  }
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => {
      s ^= s << 13;
      s ^= s >>> 17;
      s ^= s << 5;
      return (s >>> 0) / 4294967296;
    };
  }
  function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function gradient(hue, n) {
    const s = 0.95;
    const out = [];
    for (let i = 0; i < n; i++) {
      const v = n > 1 ? 1 - 0.85 * i / (n - 1) : 1;
      const c = v * s;
      const hp = hue / 60;
      const x = c * (1 - Math.abs(hp % 2 - 1));
      const m = v - c;
      const [r, g, b] = hp < 1 ? [c, x, 0] : hp < 2 ? [x, c, 0] : hp < 3 ? [0, c, x] : hp < 4 ? [0, x, c] : hp < 5 ? [x, 0, c] : [c, 0, x];
      out.push(hex((r + m) * 255, (g + m) * 255, (b + m) * 255));
    }
    return out;
  }
  function shuffled(random) {
    const colors = PALETTE_256.map(xterm256);
    for (let i = colors.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const tmp = colors[i];
      colors[i] = colors[j];
      colors[j] = tmp;
    }
    return colors;
  }
  function bar(percentRaw, reverse) {
    const pct = Math.round(percentRaw);
    const filled = Math.min(20, Math.max(0, Math.floor(pct * 20 / 100)));
    const color = reverse ? pct >= 80 ? GREEN : pct >= 50 ? YELLOW : RED : pct >= 80 ? RED : pct >= 50 ? YELLOW : GREEN;
    return [
      { text: "\u25B0".repeat(filled), color },
      { text: "\u25B1".repeat(20 - filled), dim: true },
      { text: " " + String(pct).padStart(3) + "%" }
    ];
  }
  var sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  var two = (n) => String(n).padStart(2, "0");
  function resetInfo(resetsAt, now) {
    if (resetsAt === void 0 || Number.isNaN(resetsAt)) return [];
    const diff = Math.max(0, Math.floor((resetsAt - now) / 1e3));
    const d = Math.floor(diff / 86400);
    const h = Math.floor(diff % 86400 / 3600);
    const m = Math.floor(diff % 3600 / 60);
    const left = d > 0 ? `${d}d${h}h` : h > 0 ? `${h}h${m}m` : `${m}m`;
    const at2 = new Date(resetsAt);
    const hhmm = `${two(at2.getHours())}:${two(at2.getMinutes())}`;
    const clock = sameDay(at2, new Date(now)) ? hhmm : `${hhmm} ${at2.getDate()} ${MONTHS[at2.getMonth()]}`;
    return [{ text: ` ${left.padEnd(6)} \xB7 ${clock.padEnd(11)}`, dim: true }];
  }
  var at = (y, mo, d, h, mi) => new Date(y, mo, d, h, mi).getTime();
  function festive(now) {
    const today = new Date(now);
    let year = today.getFullYear() - 1;
    let target = at(year, 11, 16, 11, 30);
    let festiveStart = at(year, 11, 16, 0, 0);
    let cycleEnd = at(year + 1, 0, 17, 23, 59);
    while (cycleEnd < now) {
      year += 1;
      target = at(year, 11, 16, 11, 30);
      festiveStart = at(year, 11, 16, 0, 0);
      cycleEnd = at(year + 1, 0, 17, 23, 59);
    }
    const start = at(year, 10, 16, 11, 30);
    return {
      target,
      start,
      isPartyTime: now >= festiveStart && now <= cycleEnd,
      isEve: sameDay(today, new Date(year, 11, 15))
    };
  }
  var CARD = "#100d1a";
  function lighten(color, amount) {
    const m = /^#([0-9a-f]{6})$/i.exec(color);
    if (!m) return color;
    const n = parseInt(m[1], 16);
    const mix = (v) => Math.round(v + (255 - v) * amount);
    return hex(mix(n >> 16 & 255), mix(n >> 8 & 255), mix(n & 255));
  }
  var HSL_STOPS = [
    { h: 349, s: 0.74, l: 0.65 },
    { h: 405, s: 0.74, l: 0.63 },
    { h: 466, s: 0.55, l: 0.63 }
  ];
  function hslHex(h, s, l) {
    const hue = (h % 360 + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(hue / 60 % 2 - 1));
    const m = l - c / 2;
    const [r, g, b] = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
    return hex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }
  function goodnessColor(t) {
    const clamped = Math.min(1, Math.max(0, t));
    const [a, b, f] = clamped <= 0.5 ? [HSL_STOPS[0], HSL_STOPS[1], clamped / 0.5] : [HSL_STOPS[1], HSL_STOPS[2], (clamped - 0.5) / 0.5];
    return hslHex(a.h + (b.h - a.h) * f, a.s + (b.s - a.s) * f, a.l + (b.l - a.l) * f);
  }
  function meterColor(_label, percent, isCountdown) {
    const pct = Math.min(100, Math.max(0, percent));
    const towardRed = pct <= 50 ? pct / 50 * 0.5 : pct <= 80 ? 0.5 + (pct - 50) / 30 * 0.5 : 1;
    return goodnessColor(isCountdown ? towardRed : 1 - towardRed);
  }
  function resetParts(resetsAt, now) {
    if (resetsAt === void 0 || Number.isNaN(resetsAt)) return {};
    const diff = Math.max(0, Math.floor((resetsAt - now) / 1e3));
    const d = Math.floor(diff / 86400);
    const h = Math.floor(diff % 86400 / 3600);
    const m = Math.floor(diff % 3600 / 60);
    const left = d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${m}m` : `${m}m`;
    const date = new Date(resetsAt);
    const hhmm = `${two(date.getHours())}:${two(date.getMinutes())}`;
    const clock = sameDay(date, new Date(now)) ? hhmm : `${date.getDate()} ${MONTHS[date.getMonth()]} ${hhmm}`;
    return { left, clock };
  }
  function buildInfo(now, snap) {
    const today = new Date(now);
    const seed = hash(`${today.getFullYear()}${two(today.getMonth() + 1)}${two(today.getDate())}${two(today.getHours())}${two(today.getMinutes())}`);
    const { target, start, isPartyTime, isEve } = festive(now);
    const meters = [];
    if (now >= start && target > start) {
      const pct = Math.floor(Math.min(Math.max(now - start, 0), target - start) * 100 / (target - start));
      meters.push({ label: "xmas", percent: pct, color: meterColor("xmas", pct, true), ...resetParts(target, now) });
    }
    if (snap) {
      if (snap.ctx !== null) meters.push({ label: "ctx", percent: snap.ctx, color: meterColor("ctx", snap.ctx, false) });
      for (const kind of ["five_hour", "seven_day"]) {
        const limit = snap.limits.find((l) => l.kind === kind);
        if (!limit) continue;
        const resets = limit.resetsAt === void 0 ? void 0 : Date.parse(limit.resetsAt);
        meters.push({
          label: kind === "five_hour" ? "5h" : "week",
          percent: limit.percent,
          color: meterColor(kind === "five_hour" ? "5h" : "week", limit.percent, false),
          ...resetParts(resets, now)
        });
      }
    }
    return {
      face: FACES[seed % FACES.length],
      phrase: isPartyTime ? "\u{1F389} It's the day! \u{1F389}" : isEve ? "\u{1F389} It's tomorrow! \u{1F389}" : PHRASES[seed % PHRASES.length],
      phraseColor: isPartyTime || isEve ? "#ffd60a" : "#ff7ae6",
      meters,
      model: snap?.model ?? "",
      dir: snap?.dir ?? ""
    };
  }
  var LIMIT_LABELS = { five_hour: "5h  ", seven_day: "week" };
  function buildRows(now, snap, isWorking, colorSeed) {
    const today = new Date(now);
    const minuteKey = `${today.getFullYear()}${two(today.getMonth() + 1)}${two(today.getDate())}${two(today.getHours())}${two(today.getMinutes())}`;
    const seed = hash(minuteKey);
    const face = { text: FACES[seed % FACES.length], color: CYAN };
    const { target, start, isPartyTime, isEve } = festive(now);
    const info = [];
    info.push([
      face,
      { text: "  " },
      isPartyTime ? { text: "\u{1F389} It's the day! \u{1F389}", color: RED } : isEve ? { text: "\u{1F389} It's tomorrow! \u{1F389}", color: RED } : { text: PHRASES[seed % PHRASES.length], color: GREEN }
    ]);
    if (now >= start && target > start) {
      const pct = Math.floor(Math.min(Math.max(now - start, 0), target - start) * 100 / (target - start));
      info.push([{ text: "xmas", dim: true }, { text: " " }, ...bar(pct, true), ...resetInfo(target, now)]);
    }
    if (snap) {
      if (snap.ctx !== null) info.push([{ text: "ctx ", dim: true }, { text: " " }, ...bar(snap.ctx, false)]);
      for (const kind of ["five_hour", "seven_day"]) {
        const limit = snap.limits.find((l) => l.kind === kind);
        if (!limit) continue;
        const resets = limit.resetsAt === void 0 ? void 0 : Date.parse(limit.resetsAt);
        info.push([
          { text: LIMIT_LABELS[kind], dim: true },
          { text: " " },
          ...bar(limit.percent, false),
          ...resetInfo(resets, now)
        ]);
      }
      const model = snap.model ? [{ text: snap.model, color: CYAN }] : [];
      const dir = snap.dir ? [{ text: snap.dir, color: WHITE }] : [];
      if (model.length || dir.length) {
        info.push([...model, ...model.length && dir.length ? [{ text: "  " }] : [], ...dir]);
      }
    }
    const art = isPartyTime ? PARTY : GAVIN;
    const random = rng(colorSeed);
    const colors = isWorking ? shuffled(random) : gradient(Math.floor(random() * 360), art.length);
    const width = Math.max(...art.map((line) => [...line].length));
    const infoStart = Math.max(0, Math.floor((art.length - info.length) / 2));
    return art.map((line, i) => ({
      art: line.padEnd(width + (line.length - [...line].length)) + "    ",
      artColor: colors[i],
      info: info[i - infoStart] ?? [],
      isParty: isPartyTime
    }));
  }
  function prettyModel(id) {
    const m = /^claude-([a-z]+)-(\d+)(?:-(\d+))?/.exec(id);
    if (!m) return id;
    const family = m[1].charAt(0).toUpperCase() + m[1].slice(1);
    return m[3] ? `${family} ${m[2]}.${m[3]}` : `${family} ${m[2]}`;
  }
  function shortDir(path) {
    const parts = path.split("/").filter(Boolean);
    return parts.slice(-2).join("/");
  }
  var WIDTH = 312;
  var HEIGHT = 120;
  function boldSvg(rows, isWorking, seed) {
    const isParty = rows[0]?.isParty ?? false;
    const word = isParty ? "PARTY" : "GAVIN";
    const random = rng(seed);
    const vivid = shuffled(random);
    const ADVANCE = { G: 0.8, A: 0.74, V: 0.7, I: 0.32, N: 0.76, P: 0.7, R: 0.74, T: 0.64, Y: 0.7 };
    const chars = [...word];
    const total = chars.reduce((sum, ch) => sum + (ADVANCE[ch] ?? 0.7), 0);
    const size = Math.min(104, (WIDTH - 12) / total);
    let cursor = 6;
    const xs = chars.map((ch) => {
      const w = (ADVANCE[ch] ?? 0.7) * size;
      const center = cursor + w / 2;
      cursor += w;
      return center.toFixed(1);
    });
    const font = `font-family="-apple-system, 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif" font-weight="900" font-size="${size.toFixed(1)}" text-anchor="middle"`;
    const fit = `x="${xs.join(" ")}" y="100"`;
    const letters = (colors) => chars.map((ch, i) => `<tspan x="${xs[i]}" fill="${colors[i % colors.length]}">${ch}</tspan>`).join("");
    const defs = [];
    let body;
    if (isWorking || isParty) {
      body = `<text ${font} ${fit}>${letters(vivid)}</text>`;
    } else {
      const stops = gradient(Math.floor(random() * 360), 6).map((c, i) => `<stop offset="${(i / 5).toFixed(2)}" stop-color="${c}"/>`).join("");
      defs.push(`<linearGradient id="g" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>`);
      body = `<text ${font} ${fit} fill="url(#g)">${word}</text>`;
    }
    const shadow = `<text ${font} ${fit} transform="translate(2 3)" fill="#000" fill-opacity="0.18">${word}</text>`;
    let extra = "";
    if (isWorking) {
      defs.push(`<clipPath id="c"><text ${font} ${fit}>${word}</text></clipPath>`);
      defs.push(
        `<linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.65"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`
      );
      extra += `<g clip-path="url(#c)"><rect y="0" width="70" height="${HEIGHT}" fill="url(#s)" transform="skewX(-20)"><animate attributeName="x" from="-90" to="${WIDTH + 60}" dur="1.6s" repeatCount="indefinite"/></rect></g>`;
    }
    if (isParty) {
      for (let i = 0; i < 26; i++) {
        const x = (random() * WIDTH).toFixed(1);
        const y = (random() * HEIGHT).toFixed(1);
        const color = vivid[i % vivid.length];
        const rot = Math.floor(random() * 180);
        extra += random() < 0.5 ? `<circle cx="${x}" cy="${y}" r="${(2 + random() * 2.5).toFixed(1)}" fill="${color}"/>` : `<rect x="${x}" y="${y}" width="7" height="3" rx="1" fill="${color}" transform="rotate(${rot} ${x} ${y})"/>`;
      }
    }
    return {
      source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}"><defs>${defs.join("")}</defs>${shadow}${body}${extra}</svg>`,
      width: WIDTH,
      height: HEIGHT,
      isAnimated: isWorking
    };
  }
  var STYLES = ["neon", "bold"];
  var NEON_HUES = ["#ff2bd6", "#00e5ff", "#39ff14", "#ffe600", "#ff6a00", "#b26bff", "#ff3864", "#00ffa3"];
  function neonSvg(rows, isWorking, seed) {
    const isParty = rows[0]?.isParty ?? false;
    const word = isParty ? "PARTY" : "GAVIN";
    const random = rng(seed);
    const chars = [...word];
    const size = 74;
    const baseline = (HEIGHT / 2 + size * 0.36).toFixed(1);
    const font = `font-family="'SF Pro Rounded', ui-rounded, 'Arial Rounded MT Bold', 'Helvetica Neue', sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" x="${WIDTH / 2}" y="${baseline}" letter-spacing="3"`;
    const start = Math.floor(random() * NEON_HUES.length);
    const colorFor = (i) => isWorking || isParty ? NEON_HUES[(start + i * 3) % NEON_HUES.length] : NEON_HUES[start];
    const flicker = isWorking ? Math.floor(random() * chars.length) : -1;
    const fade = () => {
      const dur = isWorking ? 2.5 + random() * 2.5 : 4 + random() * 5;
      const at2 = 0.15 + random() * 0.6;
      const low = (0.12 + random() * 0.25).toFixed(2);
      const keyTimes = [0, at2, at2 + 0.07, at2 + 0.16, 1].map((t) => t.toFixed(3)).join(";");
      const begin = (random() * dur).toFixed(2);
      return `<animate attributeName="stroke-opacity" values="1;1;${low};1;1" keyTimes="${keyTimes}" dur="${dur.toFixed(2)}s" begin="-${begin}s" repeatCount="indefinite"/>`;
    };
    const pulses = chars.map(
      (_, i) => !isWorking ? "" : i === flicker ? `<animate attributeName="stroke-opacity" values="1;0.25;1;1;0.5;1;1;1" dur="2.4s" repeatCount="indefinite"/>` : fade()
    );
    const breathe = isWorking ? "" : `<animate attributeName="opacity" values="1;0.3;1" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" dur="6s" repeatCount="indefinite"/>`;
    const tube = chars.map((ch, i) => `<tspan stroke="${colorFor(i)}">${pulses[i]}${ch}</tspan>`).join("");
    const core = chars.map((ch, i) => `<tspan>${pulses[i]}${ch}</tspan>`).join("");
    const letters = `<g filter="url(#glow)">${breathe}<text ${font} fill="none" stroke-width="5" stroke-linejoin="round">${tube}</text><text ${font} fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round">${core}</text></g>`;
    let sparkles = "";
    if (isParty) {
      for (let i = 0; i < 14; i++) {
        const x = 10 + random() * (WIDTH - 20);
        const y = 10 + random() * (HEIGHT - 20);
        const r = 2 + random() * 3;
        const color = NEON_HUES[i % NEON_HUES.length];
        sparkles += `<path d="M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z" fill="${color}" filter="url(#glow)"/>`;
      }
    }
    const defs = `<filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="${WIDTH}" height="${HEIGHT}"><feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b2"/><feMerge><feMergeNode in="b1"/><feMergeNode in="b1"/><feMergeNode in="b2"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="bg" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="#271d42"/><stop offset="1" stop-color="${CARD}"/></radialGradient>`;
    const panel = `<rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>`;
    return {
      source: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}"><defs>${defs}</defs>${panel}${sparkles}${letters}</svg>`,
      width: WIDTH,
      height: HEIGHT,
      isAnimated: true
    };
  }
  function wordmarkSvg(rows, isWorking, seed, style) {
    return style === "bold" ? boldSvg(rows, isWorking, seed) : neonSvg(rows, isWorking, seed);
  }
  var FUN_LINES = [
    "Boop! \u2728",
    "Ship it! \u{1F680}",
    "Tests are green in a parallel universe \u{1F308}",
    "Gradle sync complete\u2026 just kidding \u{1F418}",
    "Compose recomposed itself out of joy \u{1F3A8}",
    "It's not a bug, it's a feature flag \u{1F6A9}",
    "You found the neon button \u{1F4A1}",
    "Kotlin approves this tap \u2615",
    "ANR? Not on my watch \u23F1\uFE0F",
    "Coroutine launched: happiness \u{1F300}",
    "Null safety: your vibes are non-null \u{1F4AF}",
    "R8 kept this moment \u{1F4E6}",
    "Merge conflict resolved by friendship \u{1F91D}",
    "Lint found 0 issues with your energy \u26A1"
  ];
  function burstSvg(base, seed, fx = 0.5, fy = 0.5) {
    const random = rng(seed);
    const cx = Math.round(fx * WIDTH);
    const cy = Math.round(fy * HEIGHT);
    const open = base.indexOf(">") + 1;
    const close = base.lastIndexOf("</svg>");
    const head = base.slice(0, open);
    const inner = base.slice(open, close);
    const colors = ["#ff2bd6", "#00e5ff", "#39ff14", "#ffe600", "#ff6a00", "#b26bff"];
    const pop = `<g transform="translate(${cx} ${cy})"><g><animateTransform attributeName="transform" type="scale" values="1;1.16;0.96;1.06;1" keyTimes="0;0.18;0.4;0.6;1" dur="0.9s" fill="freeze"/><g transform="translate(${-cx} ${-cy})">${inner}</g></g></g>`;
    const ring = `<circle cx="${cx}" cy="${cy}" r="10" fill="none" stroke="#b26bff" stroke-width="3" opacity="0.7"><animate attributeName="r" from="6" to="${WIDTH * 0.45}" dur="0.9s" fill="freeze"/><animate attributeName="opacity" from="0.7" to="0" dur="0.9s" fill="freeze"/><animate attributeName="stroke-width" from="6" to="0.5" dur="0.9s" fill="freeze"/></circle>`;
    let particles = "";
    for (let i = 0; i < 36; i++) {
      const angle = random() * Math.PI * 2;
      const dist = 60 + random() * 120;
      const tx = (cx + Math.cos(angle) * dist).toFixed(1);
      const ty = (cy + Math.sin(angle) * dist * 0.6).toFixed(1);
      const color = colors[i % colors.length];
      const delay = (random() * 0.25).toFixed(2);
      const dur = (0.9 + random() * 0.8).toFixed(2);
      const r = (2 + random() * 3).toFixed(1);
      particles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="0"><animate attributeName="cx" from="${cx}" to="${tx}" begin="${delay}s" dur="${dur}s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.1 0.8 0.3 1"/><animate attributeName="cy" from="${cy}" to="${ty}" begin="${delay}s" dur="${dur}s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.1 0.8 0.3 1"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;0.6;1" begin="${delay}s" dur="${dur}s" fill="freeze"/></circle>`;
    }
    return `${head}${pop}${ring}${particles}</svg>`;
  }
  return __toCommonJS(lines_exports);
})();
