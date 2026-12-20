// ==UserScript==
// @name         Shell Shockers Customization
// @match        https://shellshock.io/*
// @run-at       document-start
// @grant        unsafeWindow
// ==/UserScript==

(() => {
  "use strict";
  const page = unsafeWindow;
  const log = (...args) => console.log("[SS]", ...args);
  const STORAGE_KEY = "ss_rose_pine_config_v1";
  const DEFAULTS = {
    particlesEnabled: true,
    particlesUrl: "https://technoz3n.is-a.dev/img/particles.png",
    fontFamily: "Rubik",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap",
    lowercaseUI: true,
    themeEnabled: true,
    crosshair: {
      enabled: true,
      native: true,
      style: "cross",
      color: "#eb6f92",
      outline: true,
      outlineColor: "#191724",
      size: 10,
      thickness: 2,
      gap: 4,
      dot: true,
      opacity: 0.95,
    },
  };
  const P = {
    base: "#191724",
    surface: "#1f1d2e",
    overlay: "#26233a",
    text: "#e0def4",
    subtle: "#908caa",
    muted: "#6e6a86",
    hlLow: "#393552",
    hlMed: "#44415a",
    hlHigh: "#56526e",
    hlMax: "#524f67",
    love: "#eb6f92",
    gold: "#f6c177",
    rose: "#ebbcba",
    pine: "#31748f",
    foam: "#9ccfd8",
    iris: "#c4a7e7",
    dawnLove: "#b4637a",
    dawnPine: "#286983",
    dawnFoam: "#56949f",
    dawnGold: "#ea9d34",
    dawnIris: "#907aa9",
    lavender: "#b7a9cf",
    pink: "#d47791",
    pinkDark: "#8f5365",
    brown: "#b98264",
    brownDark: "#8f6655",
    orange: "#d19a66",
    cream: "#f2d5a3",
  };

  const loadConfig = () => {
    try {
      const raw = page.localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULTS),
        ...parsed,
        crosshair: {
          ...structuredClone(DEFAULTS.crosshair),
          ...(parsed.crosshair || {}),
        },
      };
    } catch (err) {
      log("failed to load config, using defaults:", err);
      return structuredClone(DEFAULTS);
    }
  };

  const saveConfig = (nextCfg) => {
    try {
      page.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCfg));
    } catch (err) {
      log("failed to save config:", err);
    }
  };

  let cfg = loadConfig();

  const rgba = (hex, a) => {
    const clean = (hex || "#000000").replace("#", "");
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean.padEnd(6, "0").slice(0, 6);
    const n = parseInt(full, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  };
  const rgb = (hex) => rgba(hex, 1).replace("rgba", "rgb").replace(", 1)", ")");

  const neutrals = {
    "--ss-black": P.base,
    "--ss-white": P.text,
    "--ss-offwhite": P.text,
    "--ss-gray1": P.subtle,
    "--ss-gray2": P.muted,
    "--ss-brown": P.brown,
    "--ss-brown-2": P.brownDark,
    "--ss-transparent": "#00000000",
  };

  const blues = {
    "--ss-blue00": P.iris,
    "--ss-blue0": P.iris,
    "--ss-blue1": P.lavender,
    "--ss-blue2": P.subtle,
    "--ss-blue3": P.muted,
    "--ss-blue4": P.hlHigh,
    "--ss-blue5": P.hlMed,
    "--ss-blue6": P.lavender,
    "--ss-blue7": P.rose,
    "--ss-blue8": P.hlLow,
  };

  const warm = {
    "--ss-yellow": P.gold,
    "--ss-yellow0": P.gold,
    "--ss-gold": P.gold,
    "--ss-yolk": P.dawnGold,
    "--ss-yolk0": P.dawnGold,
    "--ss-yolk2": P.brown,
    "--ss-orange": P.orange,
    "--ss-orange1": P.dawnGold,
  };

  const reds = {
    "--ss-red0": P.love,
    "--ss-red": P.pink,
    "--ss-red2": P.dawnLove,
    "--ss-red-bright": P.love,
    "--ss-pink": P.pink,
    "--ss-pink1": P.dawnLove,
    "--ss-pink-light": P.rose,
    "--ss-pink-dark": P.pinkDark,
    "--ss-red-btn-fill": P.pink,
    "--ss-red-btn-outline": P.pinkDark,
  };

  const greens = {
    "--ss-green0": P.foam,
    "--ss-green1": P.dawnFoam,
    "--ss-green2": P.pine,
  };

  const backgrounds = {
    "--ss-darkoverlay": rgba(P.base, 0.85),
    "--ss-darkoverlay2": rgba(P.base, 0.45),
    "--ss-lightbackground": `linear-gradient(${P.hlMax}, ${P.hlLow})`,
    "--ss-popupbackground": `linear-gradient(to bottom, ${P.hlLow}, ${P.overlay}, ${P.base})`,
    "--ss-lightoverlay": `linear-gradient(${P.overlay}, ${P.hlLow}, ${P.hlMax}, ${P.hlMax})`,
    "--ss-fieldbg": `linear-gradient(${P.overlay}, ${P.text}, ${P.text}, ${P.text}, ${P.text})`,
    "--ss-scrollmask1": `linear-gradient(${rgba(P.subtle, 0)}, ${P.iris})`,
    "--ss-scrollmask2": `linear-gradient(${rgba(P.subtle, 0)}, ${P.muted})`,
    "--ss-me-player-bg": rgba(P.gold, 0.8),
  };

  const shadows = {
    "--ss-box-shadow-1": `.16em .16em 0 ${rgba(P.dawnLove, 0.25)}`,
    "--ss-box-shadow-2": `.15em .15em 0 ${rgba(P.iris, 0.3)}`,
    "--ss-box-shadow-3": `.15em .15em 0 ${rgba(P.gold, 0.3)}`,
    "--ss-text-shadow-1": `.1em .1em 0 ${rgba(P.dawnLove, 0.3)}`,
    "--ss-shadow": "rgba(0, 0, 0, .4)",
    "--ss-blueshadow": P.hlLow,
    "--ss-btn-common-txt-shadow": ".1em .1em 0 rgb(0 0 0 / 30%)",
    "--ss-btn-common-txt-shadow-blur": ".1em .1em .5em rgb(0 0 0 / 30%)",
    "--ss-btn-dark-shadow": ".15em .15em 0 rgba(0, 0, 0, .3)",
    "--ss-shadow-filter": "drop-shadow(var(--ss-btn-common-txt-shadow))",
  };

  const teams = {
    "--ss-team-blue-light": rgb(P.foam),
    "--ss-team-blue-dark": rgb(P.pine),
    "--ss-team-red-light": rgb(P.rose),
    "--ss-team-red-dark": rgb(P.dawnLove),
    "--ss-team-blue-light-trans": rgba(P.foam, 0.8),
    "--ss-team-blue-dark-trans": rgba(P.pine, 0.8),
    "--ss-team-red-light-trans": rgba(P.rose, 0.8),
    "--ss-team-red-dark-trans": rgba(P.dawnLove, 0.8),
  };

  const premium = {
    "--ss-egg-org": P.love,
    "--ss-vip": P.gold,
    "--ss-vip-txt": P.hlMax,
    "--ss-vip-blue": P.foam,
    "--ss-vip-pink": P.love,
    "--ss-vip-brown": P.brown,
    "--ss-vip-yellow": P.gold,
    "--ss-vip-red": P.love,
    "--ss-vip-purple": P.dawnIris,
    "--ss-premium": P.foam,
    "--ss-premium-txt": P.dawnPine,
    "--ss-premium-dark-green": P.pine,
    "--ss-limited": P.rose,
    "--ss-limited-txt": P.dawnLove,
    "--bundle-color": P.iris,
    "--bundle-text-color": P.hlLow,
    "--ss-vip-gold": `linear-gradient(to right, ${P.brown}, ${P.cream}, ${P.orange}, ${P.gold}, ${P.brown})`,
    "--ss-vip-store-bg": `linear-gradient(to right bottom, ${P.cream}, ${P.gold}, ${P.dawnGold}, ${P.orange}, ${P.brownDark})`,
    "--ss-premium-gradient": `linear-gradient(to right bottom, ${P.gold}, ${P.dawnGold}, ${P.orange}, ${P.brown}, ${P.pine})`,
    "--egg-pack-small-bg": `linear-gradient(146deg, ${P.hlLow} 0%, ${P.muted} 50%, ${P.foam} 100%)`,
    "--egg-pack-md-bg": `linear-gradient(146deg, ${P.hlLow} 0%, ${P.muted} 50%, ${P.iris} 100%)`,
    "--egg-pack-lg-bg": `linear-gradient(146deg, ${P.hlLow} 0%, ${P.muted} 50%, ${P.rose} 100%)`,
  };

  const platform = {
    "--ss-twitch": P.dawnIris,
    "--twitch-color": P.dawnIris,
    "--twitch-yellow": P.gold,
    "--twitch-pink": P.love,
    "--twitch-dk-pink": P.dawnLove,
    "--twitch-lt-purple": P.iris,
    "--twitch-dk-purple": P.hlMax,
    "--twitch-xtr-dk-purple": P.overlay,
    "--cg-brand-80": P.lavender,
    "--cg-brand-100": P.dawnIris,
    "--cg-brand-120": P.muted,
    "--cg-brand-bg": rgba(P.overlay, 1),
    "--ss-adblocker-text": P.iris,
  };

  const misc = {
    "--select-border": P.muted,
    "--select-focus": P.iris,
    "--select-arrow": P.subtle,
    "--ss-clear": "rgba(255, 255, 255, 0)",
    "--ss-blue2clear": rgba(P.subtle, 0),
    "--ss-blue2alpha7": rgba(P.subtle, 0.7),
    "--ss-white-60": rgba(P.text, 0.6),
    "--ss-white-90": rgba(P.text, 0.9),
  };

  const THEME_VARS = {
    ...neutrals,
    ...blues,
    ...warm,
    ...reds,
    ...greens,
    ...backgrounds,
    ...shadows,
    ...teams,
    ...premium,
    ...platform,
    ...misc,
  };

  const menuItems = ["home", "profile", "inventory", "shop"];
  const eachMenu = (fn) => menuItems.map(fn).join(",\n");

  const bevel = (name, dark, light) => `
    .bevel_${name} {
      box-shadow:
        var(--ss-box-shadow-1),
        var(--ss-btn-dark-bevel) ${dark},
        var(--ss-btn-light-bevel) ${light} !important;
    }`;

  const pressed = (
    name,
    outer,
    innerDark,
    innerLight,
    innerLightSize = ".1em .1em .3em"
  ) => `
    .bevel_${name}.selected,
    .bevel_${name}:active {
      box-shadow:
        .05em .05em .3em ${outer},
        inset -.1em -.1em .3em ${innerDark},
        inset ${innerLightSize} ${innerLight} !important;
    }`;

  const buildCrosshairCss = (xh) => {
    if (!xh.native) return "";

    const color = rgba(xh.color, xh.opacity);
    const outline = xh.outline
      ? `0 0 0 1px ${rgba(xh.outlineColor, xh.opacity)}`
      : "none";

    return `
    #crosshairContainer .crosshair,
    #reticleDot {
      background: ${color} !important;
      background-color: ${color} !important;
      box-shadow: ${outline} !important;
    }
  `;
  };

  const buildComponentCss = (state) => `
    ${
      state.lowercaseUI
        ? `
    *:not(canvas):not(svg):not(i):not([class*="icon"]):not([data-ss-ui="true"]):not([data-ss-ui="true"] *) {
      text-transform: lowercase !important;
      font-weight: 500 !important;
    }`
        : ""
    }

    ${eachMenu(
      (n) => `.${n}-menu-item .main-menu-button > svg:first-child path:first-child`
    )} {
      fill: var(--ss-blue8) !important;
      opacity: 0.5 !important;
    }
    ${eachMenu((n) => `.${n}-menu-item .main-nav-item-bg`)} {
      fill: var(--ss-blue4) !important;
    }
    .stat-wrapper .stat:nth-child(2n) > div {
      background-color: var(--ss-blue4) !important;
    }

    .player-challenges-container {
      background: var(--ss-blue4) !important;
      border: var(--ss-common-border-width) solid var(--ss-blue5) !important;
    }
    .player-challenges-container .player-challenge-single {
      background-color: ${P.muted} !important;
      border-bottom: var(--ss-common-border-width) solid var(--ss-blue5) !important;
    }
    .player-challenge-single-reward {
      color: var(--ss-yolk) !important;
    }

    ${bevel("blue", P.hlLow, P.muted)}
    ${bevel("blue_light", P.hlHigh, P.subtle)}
    ${bevel("red", P.pinkDark, P.pink)}
    ${bevel("green", P.dawnPine, P.dawnFoam)}

    ${pressed("blue", P.hlHigh, P.hlLow, P.muted, ".02em .02em .2em")}
    ${pressed("green", P.dawnPine, P.dawnPine, P.dawnFoam)}
    ${pressed("red", P.pinkDark, P.pinkDark, P.pink)}

    .box_blue4 {
      background-color: var(--ss-blue3) !important;
    }
  `;

  const FONT_CSS = `
    @import url('${DEFAULTS.fontUrl}');

    html,
    body,
    body *:not(canvas):not(svg):not(i):not([class*="icon"]) {
      font-family: "${DEFAULTS.fontFamily}", sans-serif !important;
    }
  `;

  const UI_CSS = `
    #ss-crosshair-overlay {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 999990;
      display: none;
    }

    #ss-crosshair-overlay.active {
      display: block;
    }

    #ss-menu-toggle-btn {
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 999995;
      background: #1f1d2e;
      color: #e0def4;
      border: 1.5px solid #44415a;
      border-radius: 10px;
      padding: 7px 12px;
      font-family: "Rubik", sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.02em;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
      transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
    }

    #ss-menu-toggle-btn:hover {
      background: #26233a;
      border-color: #c4a7e7;
      transform: translateY(-1px);
    }

    #ss-config-panel {
      position: fixed;
      top: 50%;
      right: 18px;
      transform: translateY(-50%);
      width: 320px;
      max-height: calc(100vh - 76px);
      overflow-y: auto;
      z-index: 999999;
      display: none;
      background: #191724;
      color: #e0def4;
      border: 1.5px solid #44415a;
      border-radius: 14px;
      padding: 14px;
      font-family: "Rubik", sans-serif;
      font-size: 12.5px;
      font-weight: 500;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.6);
      scrollbar-width: thin;
      scrollbar-color: #44415a transparent;
    }

    #ss-config-panel.open {
      display: block;
    }

    .ss-panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 10px;
      margin-bottom: 12px;
      border-bottom: 1px solid #393552;
    }

    .ss-panel-title {
      font-size: 14px;
      font-weight: 500;
      color: #e0def4;
    }

    .ss-panel-sub {
      font-size: 11px;
      font-weight: 500;
      color: #908caa;
    }

    .ss-close-btn {
      background: #1f1d2e;
      color: #908caa;
      border: 1px solid #44415a;
      border-radius: 8px;
      width: 26px;
      height: 26px;
      font-family: "Rubik", sans-serif;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .ss-close-btn:hover {
      color: #e0def4;
      border-color: #6e6a86;
    }

    .ss-section {
      background: #1f1d2e;
      border: 1px solid #393552;
      border-radius: 11px;
      padding: 10px 11px;
      margin-bottom: 10px;
    }

    .ss-section-label {
      font-size: 11px;
      font-weight: 500;
      color: #c4a7e7;
      margin-bottom: 8px;
      display: block;
    }

    .ss-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }

    .ss-row:last-child {
      margin-bottom: 0;
    }

    .ss-row-label {
      color: #e0def4;
      font-size: 12px;
      font-weight: 500;
    }

    .ss-row-val {
      color: #908caa;
      font-size: 11px;
      font-weight: 500;
      min-width: 34px;
      text-align: right;
    }

    .ss-checkbox {
      accent-color: #eb6f92;
      width: 15px;
      height: 15px;
      cursor: pointer;
    }

    .ss-input,
    .ss-select {
      background: #191724;
      color: #e0def4;
      border: 1px solid #44415a;
      border-radius: 8px;
      padding: 5px 8px;
      font-family: "Rubik", sans-serif;
      font-size: 12px;
      font-weight: 500;
      outline: none;
    }

    .ss-input:focus,
    .ss-select:focus {
      border-color: #9ccfd8;
    }

    .ss-input-wide {
      width: 100%;
      box-sizing: border-box;
      margin-top: 4px;
    }

    .ss-color-input {
      width: 34px;
      height: 24px;
      padding: 0;
      border: 1px solid #44415a;
      border-radius: 7px;
      background: transparent;
      cursor: pointer;
    }

    .ss-slider {
      flex: 1;
      accent-color: #c4a7e7;
      cursor: pointer;
    }

    .ss-swatches {
      display: flex;
      gap: 5px;
      margin-top: 6px;
      margin-bottom: 8px;
    }

    .ss-swatch {
      width: 18px;
      height: 18px;
      border-radius: 6px;
      border: 1px solid #44415a;
      cursor: pointer;
      padding: 0;
    }

    .ss-preview-box {
      height: 76px;
      border-radius: 10px;
      background: #191724;
      border: 1px solid #393552;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 8px;
      position: relative;
      overflow: hidden;
    }

    .ss-actions {
      display: flex;
      gap: 8px;
      margin-top: 6px;
    }

    .ss-btn {
      flex: 1;
      background: #1f1d2e;
      color: #e0def4;
      border: 1px solid #44415a;
      border-radius: 9px;
      padding: 7px 10px;
      font-family: "Rubik", sans-serif;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }

    .ss-btn:hover {
      background: #26233a;
      border-color: #6e6a86;
    }

    .ss-btn-accent {
      border-color: #eb6f92;
      color: #ebbcba;
    }
  `;

  const hookImageSrc = () => {
    const descriptor = Object.getOwnPropertyDescriptor(
      page.HTMLImageElement.prototype,
      "src"
    );

    Object.defineProperty(page.HTMLImageElement.prototype, "src", {
      ...descriptor,
      set(value) {
        if (
          cfg.particlesEnabled &&
          typeof value === "string" &&
          value.includes("particles.webp")
        ) {
          this.crossOrigin = "anonymous";
          value = cfg.particlesUrl || DEFAULTS.particlesUrl;
          log("Replaced particles.webp");
        }
        return descriptor.set.call(this, value);
      },
    });
  };

  const applyThemeVars = () => {
    const root = page.document.documentElement;
    for (const prop of Object.keys(THEME_VARS)) {
      if (cfg.themeEnabled) {
        root.style.setProperty(prop, THEME_VARS[prop], "important");
      } else {
        root.style.removeProperty(prop);
      }
    }
  };

  const injectStyle = (id, css) => {
    let el = page.document.getElementById(id);
    if (!el) {
      el = page.document.createElement("style");
      el.id = id;
      (page.document.head || page.document.documentElement).appendChild(el);
    }
    el.textContent = css;
  };

  const syncStyles = () => {
    applyThemeVars();
    injectStyle("ss-rose-pine-components", buildComponentCss(cfg));
    injectStyle("ss-rubik-font", FONT_CSS);
    injectStyle("ss-custom-ui", UI_CSS);
    injectStyle("ss-native-crosshair", buildCrosshairCss(cfg.crosshair));
  };

  const renderCrosshairSvg = (xh) => {
    const size = Number(xh.size) || 10;
    const gap = Number(xh.gap) || 0;
    const thickness = Math.max(1, Number(xh.thickness) || 2);
    const radius =
      xh.style === "circle" ? Math.max(4, gap + size) : gap + size + thickness + 4;
    const boxSize = Math.max(40, radius * 2 + 8);
    const center = boxSize / 2;

    const strokeOutline = xh.outline ? xh.outlineColor || "#191724" : "none";
    const strokeWidth = xh.outline ? thickness + 2 : thickness;

    let shapes = "";

    if (xh.style === "circle") {
      if (xh.outline) {
        shapes += `<circle cx="${center}" cy="${center}" r="${gap + size}" fill="none" stroke="${strokeOutline}" stroke-width="${thickness + 2}" />`;
      }
      shapes += `<circle cx="${center}" cy="${center}" r="${gap + size}" fill="none" stroke="${xh.color}" stroke-width="${thickness}" />`;
    } else if (xh.style === "cross") {
      const lines = [
        [center - gap - size, center, center - gap, center],
        [center + gap, center, center + gap + size, center],
        [center, center - gap - size, center, center - gap],
        [center, center + gap, center, center + gap + size],
      ];

      if (xh.outline) {
        for (const [x1, y1, x2, y2] of lines) {
          shapes += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeOutline}" stroke-width="${strokeWidth}" stroke-linecap="round" />`;
        }
      }
      for (const [x1, y1, x2, y2] of lines) {
        shapes += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${xh.color}" stroke-width="${thickness}" stroke-linecap="round" />`;
      }
    }

    if (xh.dot || xh.style === "dot") {
      const dotR = Math.max(1.5, thickness * 0.85);
      if (xh.outline) {
        shapes += `<circle cx="${center}" cy="${center}" r="${dotR + 1}" fill="${strokeOutline}" />`;
      }
      shapes += `<circle cx="${center}" cy="${center}" r="${dotR}" fill="${xh.color}" />`;
    }

    return `<svg width="${boxSize}" height="${boxSize}" viewBox="0 0 ${boxSize} ${boxSize}" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);opacity:${xh.opacity};overflow:visible;">${shapes}</svg>`;
  };

  let overlayEl = null;
  let previewEl = null;

  const updateCrosshair = () => {
    const xh = cfg.crosshair;
    const html = renderCrosshairSvg(xh);

    if (overlayEl) {
      overlayEl.classList.toggle("active", Boolean(xh.enabled));
      overlayEl.innerHTML = xh.enabled ? html : "";
    }
    if (previewEl) previewEl.innerHTML = html;
  };

  const buildConfigUI = () => {
    if (page.document.getElementById("ss-menu-toggle-btn")) return;

    overlayEl = page.document.createElement("div");
    overlayEl.id = "ss-crosshair-overlay";
    overlayEl.setAttribute("data-ss-ui", "true");
    page.document.body.appendChild(overlayEl);

    const toggleBtn = page.document.createElement("button");
    toggleBtn.id = "ss-menu-toggle-btn";
    toggleBtn.type = "button";
    toggleBtn.textContent = "ss config";
    toggleBtn.setAttribute("data-ss-ui", "true");
    page.document.body.appendChild(toggleBtn);

    const panel = page.document.createElement("div");
    panel.id = "ss-config-panel";
    panel.setAttribute("data-ss-ui", "true");

    const swatches = [P.love, P.foam, P.gold, P.iris, P.rose, P.text];

    panel.innerHTML = `
      <div class="ss-panel-header">
        <div>
          <div class="ss-panel-title">shell shockers config</div>
          <div class="ss-panel-sub">toggle with right shift or f8</div>
        </div>
        <button class="ss-close-btn" id="ss-close-panel" type="button">×</button>
      </div>

      <div class="ss-section">
        <span class="ss-section-label">crosshair</span>
        <div class="ss-preview-box" id="ss-xh-preview"></div>

        <div class="ss-row">
          <span class="ss-row-label">custom crosshair</span>
          <input type="checkbox" class="ss-checkbox" id="ss-xh-enabled">
        </div>

        <div class="ss-row">
          <span class="ss-row-label">restyle game crosshair</span>
          <input type="checkbox" class="ss-checkbox" id="ss-xh-native">
        </div>

        <div class="ss-row">
          <span class="ss-row-label">style</span>
          <select class="ss-select" id="ss-xh-style">
            <option value="cross">cross</option>
            <option value="dot">dot</option>
            <option value="circle">circle</option>
          </select>
        </div>

        <div class="ss-row">
          <span class="ss-row-label">color</span>
          <input type="color" class="ss-color-input" id="ss-xh-color">
        </div>

        <div class="ss-swatches" id="ss-xh-swatches"></div>

        <div class="ss-row">
          <span class="ss-row-label">outline</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <input type="color" class="ss-color-input" id="ss-xh-outline-color">
            <input type="checkbox" class="ss-checkbox" id="ss-xh-outline">
          </div>
        </div>

        <div class="ss-row">
          <span class="ss-row-label">center dot</span>
          <input type="checkbox" class="ss-checkbox" id="ss-xh-dot">
        </div>

        <div class="ss-row">
          <span class="ss-row-label">size</span>
          <input type="range" class="ss-slider" id="ss-xh-size" min="2" max="32" step="1">
          <span class="ss-row-val" id="ss-xh-size-val"></span>
        </div>

        <div class="ss-row">
          <span class="ss-row-label">thickness</span>
          <input type="range" class="ss-slider" id="ss-xh-thickness" min="1" max="8" step="0.5">
          <span class="ss-row-val" id="ss-xh-thickness-val"></span>
        </div>

        <div class="ss-row">
          <span class="ss-row-label">gap</span>
          <input type="range" class="ss-slider" id="ss-xh-gap" min="0" max="24" step="1">
          <span class="ss-row-val" id="ss-xh-gap-val"></span>
        </div>

        <div class="ss-row">
          <span class="ss-row-label">opacity</span>
          <input type="range" class="ss-slider" id="ss-xh-opacity" min="0.1" max="1" step="0.05">
          <span class="ss-row-val" id="ss-xh-opacity-val"></span>
        </div>
      </div>

      <div class="ss-section">
        <span class="ss-section-label">particles & theme</span>

        <div class="ss-row">
          <span class="ss-row-label">custom particles</span>
          <input type="checkbox" class="ss-checkbox" id="ss-particles-enabled">
        </div>

        <div style="margin-bottom:8px;">
          <span class="ss-row-label">particles url</span>
          <input type="text" class="ss-input ss-input-wide" id="ss-particles-url" placeholder="https://...">
        </div>

        <div class="ss-row">
          <span class="ss-row-label">rose pine theme</span>
          <input type="checkbox" class="ss-checkbox" id="ss-theme-enabled">
        </div>

        <div class="ss-row">
          <span class="ss-row-label">lowercase ui</span>
          <input type="checkbox" class="ss-checkbox" id="ss-lowercase-ui">
        </div>
      </div>

      <div class="ss-actions">
        <button class="ss-btn ss-btn-accent" id="ss-reset-config" type="button">reset defaults</button>
      </div>
    `;

    page.document.body.appendChild(panel);
    previewEl = panel.querySelector("#ss-xh-preview");

    const el = {
      xhEnabled: panel.querySelector("#ss-xh-enabled"),
      xhNative: panel.querySelector("#ss-xh-native"),
      xhStyle: panel.querySelector("#ss-xh-style"),
      xhColor: panel.querySelector("#ss-xh-color"),
      xhOutline: panel.querySelector("#ss-xh-outline"),
      xhOutlineColor: panel.querySelector("#ss-xh-outline-color"),
      xhDot: panel.querySelector("#ss-xh-dot"),
      xhSize: panel.querySelector("#ss-xh-size"),
      xhSizeVal: panel.querySelector("#ss-xh-size-val"),
      xhThickness: panel.querySelector("#ss-xh-thickness"),
      xhThicknessVal: panel.querySelector("#ss-xh-thickness-val"),
      xhGap: panel.querySelector("#ss-xh-gap"),
      xhGapVal: panel.querySelector("#ss-xh-gap-val"),
      xhOpacity: panel.querySelector("#ss-xh-opacity"),
      xhOpacityVal: panel.querySelector("#ss-xh-opacity-val"),
      particlesEnabled: panel.querySelector("#ss-particles-enabled"),
      particlesUrl: panel.querySelector("#ss-particles-url"),
      themeEnabled: panel.querySelector("#ss-theme-enabled"),
      lowercaseUi: panel.querySelector("#ss-lowercase-ui"),
      resetBtn: panel.querySelector("#ss-reset-config"),
      closeBtn: panel.querySelector("#ss-close-panel"),
    };

    const syncFormValues = () => {
      const xh = cfg.crosshair;
      el.xhEnabled.checked = Boolean(xh.enabled);
      el.xhNative.checked = Boolean(xh.native);
      el.xhStyle.value = xh.style;
      el.xhColor.value = xh.color;
      el.xhOutline.checked = Boolean(xh.outline);
      el.xhOutlineColor.value = xh.outlineColor;
      el.xhDot.checked = Boolean(xh.dot);

      el.xhSize.value = xh.size;
      el.xhSizeVal.textContent = `${xh.size}`;

      el.xhThickness.value = xh.thickness;
      el.xhThicknessVal.textContent = `${xh.thickness}`;

      el.xhGap.value = xh.gap;
      el.xhGapVal.textContent = `${xh.gap}`;

      el.xhOpacity.value = xh.opacity;
      el.xhOpacityVal.textContent = `${Math.round(xh.opacity * 100)}%`;

      el.particlesEnabled.checked = Boolean(cfg.particlesEnabled);
      el.particlesUrl.value = cfg.particlesUrl;
      el.themeEnabled.checked = Boolean(cfg.themeEnabled);
      el.lowercaseUi.checked = Boolean(cfg.lowercaseUI);
    };

    const swatchContainer = panel.querySelector("#ss-xh-swatches");
    for (const hex of swatches) {
      const btn = page.document.createElement("button");
      btn.type = "button";
      btn.className = "ss-swatch";
      btn.style.backgroundColor = hex;
      btn.title = hex;
      btn.addEventListener("click", () => {
        cfg.crosshair.color = hex;
        saveConfig(cfg);
        syncFormValues();
        syncStyles();
        updateCrosshair();
      });
      swatchContainer.appendChild(btn);
    }

    const onChange = () => {
      cfg.crosshair.enabled = el.xhEnabled.checked;
      cfg.crosshair.native = el.xhNative.checked;
      cfg.crosshair.style = el.xhStyle.value;
      cfg.crosshair.color = el.xhColor.value;
      cfg.crosshair.outline = el.xhOutline.checked;
      cfg.crosshair.outlineColor = el.xhOutlineColor.value;
      cfg.crosshair.dot = el.xhDot.checked;
      cfg.crosshair.size = Number(el.xhSize.value);
      cfg.crosshair.thickness = Number(el.xhThickness.value);
      cfg.crosshair.gap = Number(el.xhGap.value);
      cfg.crosshair.opacity = Number(el.xhOpacity.value);

      cfg.particlesEnabled = el.particlesEnabled.checked;
      cfg.particlesUrl = el.particlesUrl.value.trim() || DEFAULTS.particlesUrl;
      cfg.themeEnabled = el.themeEnabled.checked;
      cfg.lowercaseUI = el.lowercaseUi.checked;

      saveConfig(cfg);
      syncFormValues();
      syncStyles();
      updateCrosshair();
    };

    for (const control of [
      el.xhEnabled,
      el.xhNative,
      el.xhStyle,
      el.xhColor,
      el.xhOutline,
      el.xhOutlineColor,
      el.xhDot,
      el.xhSize,
      el.xhThickness,
      el.xhGap,
      el.xhOpacity,
      el.particlesEnabled,
      el.particlesUrl,
      el.themeEnabled,
      el.lowercaseUi,
    ]) {
      control.addEventListener("input", onChange);
      control.addEventListener("change", onChange);
    }

    const togglePanel = (force) => {
      const next =
        typeof force === "boolean" ? force : !panel.classList.contains("open");
      panel.classList.toggle("open", next);
    };

    toggleBtn.addEventListener("click", () => togglePanel());
    el.closeBtn.addEventListener("click", () => togglePanel(false));

    el.resetBtn.addEventListener("click", () => {
      cfg = structuredClone(DEFAULTS);
      saveConfig(cfg);
      syncFormValues();
      syncStyles();
      updateCrosshair();
    });

    page.addEventListener("keydown", (e) => {
      if (e.code === "ShiftRight" || e.code === "F8") {
        e.preventDefault();
        togglePanel();
      }
    });

    syncFormValues();
    updateCrosshair();
  };

  const onBodyReady = (fn) => {
    if (page.document.body) fn();
    else page.addEventListener("DOMContentLoaded", fn, { once: true });
  };

  hookImageSrc();
  syncStyles();
  onBodyReady(() => {
    buildConfigUI();
    log("theme initialized");
  });
})();
