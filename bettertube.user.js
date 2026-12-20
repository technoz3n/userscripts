// ==UserScript==
// @name         bettertube
// @namespace    technoz3n.bettertube
// @icon         https://www.youtube.com/s/desktop/3692d572/img/favicon_144x144.png
// @version      1.1.0
// @match        https://*.youtube.com/*
// @grant        GM_addStyle
// @run-at       document-start
// @author       technoz3n
// @description  remove youtube shorts, ask youtube buttons, and games
// ==/UserScript==

GM_addStyle(`
    ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
    ytd-reel-shelf-renderer,
    ytd-rich-item-renderer:has(a[href^="/shorts/"]),
    ytd-video-renderer:has(a[href^="/shorts/"]),
    ytd-grid-video-renderer:has(a[href^="/shorts/"]),
    ytd-guide-entry-renderer:has(a[href^="/shorts"]),
    ytd-mini-guide-entry-renderer:has(a[href^="/shorts"]),
    yt-chip-cloud-chip-renderer:has(a[href^="/shorts"]) {
        display: none !important;
    }

    ytd-guide-entry-renderer:has(a[href^="/gaming"]),
    ytd-guide-entry-renderer:has(a[href^="/playables"]),
    ytd-mini-guide-entry-renderer:has(a[href^="/playables"]) {
        display: none !important;
    }

    yt-searchbox button-view-model:has(button[aria-label="Ask YouTube"]),
    yt-chip-cloud-chip-renderer[chip-style="STYLE_AI_MODE_CHIP"],
    ytd-feed-filter-chip-bar-renderer yt-chip-cloud-chip-renderer[has-icon] {
        display: none !important;
    }
`);
