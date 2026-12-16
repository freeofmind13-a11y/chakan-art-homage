/**
 * ==========================================================================
 * Chakan Relaxing · Artist Homage Archive — Main Gallery Script
 * ==========================================================================
 *
 * This script handles three main jobs:
 * 1. Rendering framed artwork cards from the HOMAGE_ITEMS array (js/data.js).
 * 2. Filtering displayed cards when the visitor clicks an artist button.
 * 3. Opening and closing the detail modal with full notes and YouTube link.
 */

// Wait until the HTML page is fully parsed before querying elements.
document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. GRAB PAGE ELEMENTS
  // ------------------------------------------------------------------------
  const galleryGrid = document.getElementById("galleryGrid");
  const filterBar = document.getElementById("filterBar");
  let filterButtons = Array.from(filterBar.querySelectorAll(".filter-btn"));
  const galleryStatus = document.getElementById("galleryStatus");

  // Modal elements
  const detailModal = document.getElementById("detailModal");
  const modalDialog = detailModal ? detailModal.querySelector(".modal-dialog") : null;
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalFrame = document.getElementById("modalFrame");
  const modalArtwork = document.getElementById("modalArtwork");
  const modalPlayerBar = document.getElementById("modalPlayerBar");
  const modalPlayerToggle = document.getElementById("modalPlayerToggle");
  const modalPlayerFallback = document.getElementById("modalPlayerFallback");
  const modalPalette = document.getElementById("modalPalette");
  const modalArtist = document.getElementById("modalArtist");
  const modalTitle = document.getElementById("modalTitle");
  const modalMood = document.getElementById("modalMood");
  let modalMusicNoteBlock = document.getElementById("modalMusicNoteBlock");
  let modalMusicNote = document.getElementById("modalMusicNote");
  const modalNote = document.getElementById("modalNote");
  let modalStoryBlock = document.getElementById("modalStoryBlock");
  let modalStory = document.getElementById("modalStory");
  let modalWorksBlock = document.getElementById("modalWorksBlock");
  let modalWorksList = document.getElementById("modalWorksList");
  const legacyGrowthBlock = document.getElementById("modalGrowthBlock");
  const modalYoutubeLink = document.getElementById("modalYoutubeLink");
  const modalYoutubeLabel = modalYoutubeLink ? modalYoutubeLink.querySelector("span") : null;
  const modalLinkNotice = document.getElementById("modalLinkNotice");

  // Ambient background music control elements
  const galleryAudio = document.getElementById("galleryAudio");
  const ambientAudioPill = document.getElementById("ambientAudioPill");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioIconPlay = document.getElementById("audioIconPlay");
  const audioIconPause = document.getElementById("audioIconPause");
  const audioToggleLabel = document.getElementById("audioToggleLabel");
  const audioStateBadge = document.getElementById("audioStateBadge");
  const audioMuteBtn = document.getElementById("audioMuteBtn");
  const audioIconVolume = document.getElementById("audioIconVolume");
  const audioIconMuted = document.getElementById("audioIconMuted");
  const audioVolumeSlider = document.getElementById("audioVolumeSlider");
  const audioStatusNote = document.getElementById("audioStatusNote");

  // Backdrop brightness dimmer control elements (Dark / Balanced / Bright)
  const bgBrightnessBar = document.getElementById("bgBrightnessBar");
  const bgModeButtons = bgBrightnessBar
    ? Array.from(bgBrightnessBar.querySelectorAll(".bg-mode-btn"))
    : [];

  // Ensure the brief Music Note block exists right below Atmosphere & Mood
  function ensureModalMusicNoteBlock() {
    if (modalMusicNoteBlock && modalMusicNote) return;
    if (!modalMood || !modalMood.parentElement) return;

    modalMusicNoteBlock = document.createElement("div");
    modalMusicNoteBlock.className = "modal-meta-block modal-music-note-block";
    modalMusicNoteBlock.id = "modalMusicNoteBlock";
    modalMusicNoteBlock.hidden = true;

    const label = document.createElement("span");
    label.className = "meta-label";
    label.textContent = "Music Note";

    modalMusicNote = document.createElement("p");
    modalMusicNote.className = "modal-music-note";
    modalMusicNote.id = "modalMusicNote";

    modalMusicNoteBlock.append(label, modalMusicNote);
    modalMood.parentElement.insertAdjacentElement("afterend", modalMusicNoteBlock);
  }

  // Return the curated mood-matched music note, or a gentle fallback from mood/artist
  function getMusicNoteText(item) {
    if (typeof item.musicNote === "string" && item.musicNote.trim()) {
      return item.musicNote.trim();
    }
    const moodText = typeof item.mood === "string" ? item.mood.trim() : "";
    if (moodText) {
      return `Slow ambient listening paired with ${moodText.toLowerCase()} inspired by ${item.artist}.`;
    }
    return "";
  }

  // Ensure the unified Artist Story & Background block exists even if index.html is older
  function ensureModalStoryBlock() {
    if (legacyGrowthBlock) {
      legacyGrowthBlock.hidden = true;
    }

    if (modalStoryBlock && modalStory) return;
    if (!modalNote || !modalNote.parentElement) return;

    modalStoryBlock = document.createElement("div");
    modalStoryBlock.className = "modal-meta-block modal-story-block";
    modalStoryBlock.id = "modalStoryBlock";
    modalStoryBlock.hidden = true;

    const label = document.createElement("span");
    label.className = "meta-label";
    label.textContent = "Artist Story & Background";

    modalStory = document.createElement("div");
    modalStory.className = "modal-story";
    modalStory.id = "modalStory";

    modalStoryBlock.append(label, modalStory);
    modalNote.parentElement.insertAdjacentElement("afterend", modalStoryBlock);
  }

  // Ensure the Signature Works block exists right after the story section
  function ensureModalWorksBlock() {
    if (modalWorksBlock && modalWorksList) return;
    const anchor = modalStoryBlock || (modalNote && modalNote.parentElement);
    if (!anchor) return;

    modalWorksBlock = document.createElement("div");
    modalWorksBlock.className = "modal-meta-block modal-works-block";
    modalWorksBlock.id = "modalWorksBlock";
    modalWorksBlock.hidden = true;

    const label = document.createElement("span");
    label.className = "meta-label";
    label.textContent = "Signature Works";

    modalWorksList = document.createElement("ol");
    modalWorksList.className = "modal-works-list";
    modalWorksList.id = "modalWorksList";

    modalWorksBlock.append(label, modalWorksList);
    anchor.insertAdjacentElement("afterend", modalWorksBlock);
  }

  // Combine story / biography (and any optional growth field) into clean paragraphs
  function getNarrativeParagraphs(item) {
    const rawSections = [item.story, item.biography, item.growth]
      .filter((value) => typeof value === "string" && value.trim().length > 0)
      .map((value) => value.trim());

    if (rawSections.length === 0) return [];

    return rawSections
      .join("\n\n")
      .split(/\n\s*\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  // ------------------------------------------------------------------------
  // 2. APPLICATION STATE & SAFE ITEM DEDUPLICATION
  // ------------------------------------------------------------------------
  // Deduplicate HOMAGE_ITEMS by id (and artist + title) so counts and cards stay clean
  // even if a duplicate object is ever pasted into js/data.js.
  function getUniqueHomageItems(items) {
    if (!Array.isArray(items)) return [];
    const seenIds = new Set();
    const seenTitleKeys = new Set();

    return items.filter((item) => {
      if (!item || typeof item !== "object") return false;
      const idKey = String(item.id || "").trim().toLowerCase();
      const titleKey = `${String(item.artist || "").trim().toLowerCase()}::${String(item.title || "").trim().toLowerCase()}`;

      if ((idKey && seenIds.has(idKey)) || (titleKey !== "::" && seenTitleKeys.has(titleKey))) {
        return false;
      }

      if (idKey) seenIds.add(idKey);
      if (titleKey !== "::") seenTitleKeys.add(titleKey);
      return true;
    });
  }

  const archiveItems = getUniqueHomageItems(
    typeof HOMAGE_ITEMS !== "undefined" ? HOMAGE_ITEMS : []
  );

  // Keep track of which artist filter is selected and which card opened the modal.
  let activeArtist = "All";
  let lastFocusedElement = null;
  let activeModalItem = null;
  let isModalVideoActive = false;

  // Fallback palette used if an item does not match a predefined painter theme.
  const DEFAULT_PALETTE = ["#20232b", "#4e4138", "#b38756", "#e4cca0"];

  // Map known study IDs and artist names to bespoke gallery palettes & SVG compositions
  function resolveArtworkVisuals(item) {
    const idKey = String(item.id || "").toLowerCase();
    const artistKey = String(item.artist || "").toLowerCase();

    if (Array.isArray(item.palette) && item.palette.length >= 4 && item.artworkType) {
      return { palette: item.palette, artworkType: item.artworkType };
    }

    if (idKey.includes("turner") || artistKey.includes("turner")) {
      return {
        palette: ["#2c231c", "#7c5737", "#d39c58", "#f6e1ae"],
        artworkType: "turner-light"
      };
    }

    if (idKey.includes("chagall") || artistKey.includes("chagall")) {
      return {
        palette: ["#101d42", "#233c7b", "#5c77b8", "#eed28c"],
        artworkType: "chagall-dream"
      };
    }

    if (idKey.includes("rodin") || artistKey.includes("rodin")) {
      return {
        palette: ["#191613", "#493a2d", "#8c6d4d", "#d8be96"],
        artworkType: "rodin-atelier"
      };
    }

    if (idKey.includes("kimhongdo") || artistKey.includes("kim hong")) {
      return {
        palette: ["#24231e", "#6c695b", "#c5b99b", "#e6dcc3"],
        artworkType: "kimhongdo-orioles"
      };
    }

    if (idKey.includes("fankuan") || artistKey.includes("fan kuan")) {
      return {
        palette: ["#191d1e", "#4b5253", "#989e98", "#dcd9cc"],
        artworkType: "fankuan-mountains"
      };
    }

    if (idKey.includes("jeongseon") || artistKey.includes("jeong seon")) {
      return {
        palette: ["#1a1f22", "#475257", "#9ba4a2", "#e2dfd3"],
        artworkType: "fankuan-mountains"
      };
    }

    if (idKey.includes("angyeon") || artistKey.includes("an gyeon")) {
      return {
        palette: ["#2f2b27", "#6f6458", "#c8a397", "#eedfd2"],
        artworkType: "abstract"
      };
    }

    if (idKey.includes("shinyunbok") || artistKey.includes("shin yun")) {
      return {
        palette: ["#161b2e", "#374263", "#b89c78", "#eee2c8"],
        artworkType: "munch-20"
      };
    }

    if (idKey.includes("irworobongdo") || artistKey.includes("joseon royal")) {
      return {
        palette: ["#162742", "#265947", "#b84433", "#e6c788"],
        artworkType: "abstract"
      };
    }

    if (idKey.includes("caravaggio") || artistKey.includes("caravaggio")) {
      return {
        palette: ["#0c0908", "#3d1d17", "#9d6235", "#ecd2a2"],
        artworkType: "caravaggio-shadow"
      };
    }

    if (idKey.includes("corot") || artistKey.includes("corot")) {
      return {
        palette: ["#2a3531", "#65776c", "#a8b7a8", "#e8dfd0"],
        artworkType: "corot-mist"
      };
    }

    if (idKey.includes("munch-golden-sun")) {
      return {
        palette: ["#2d241c", "#9c5a2d", "#dfa146", "#f8e4a8"],
        artworkType: "turner-light"
      };
    }

    if (idKey.includes("munch-19") || idKey.includes("munch-moonlight-shore")) {
      return {
        palette: ["#242b44", "#5c3b4c", "#c87455", "#e8c48d"],
        artworkType: "munch-19"
      };
    }

    if (idKey.includes("munch") || artistKey.includes("munch")) {
      return {
        palette: ["#182428", "#2d4547", "#b8894c", "#efd39c"],
        artworkType: "munch-20"
      };
    }

    if (idKey.includes("gogh") || artistKey.includes("gogh")) {
      return {
        palette: ["#152445", "#2c4e82", "#7ca1bd", "#ebd07a"],
        artworkType: "vangogh-night"
      };
    }

    if (artistKey.includes("klimt")) {
      return {
        palette: ["#262118", "#6d5830", "#c9a452", "#ead79a"],
        artworkType: "abstract"
      };
    }

    if (artistKey.includes("monet")) {
      return {
        palette: ["#1f2e3b", "#45687a", "#88a6a4", "#e3d6b8"],
        artworkType: "abstract"
      };
    }

    return {
      palette: Array.isArray(item.palette) && item.palette.length >= 4
        ? item.palette
        : DEFAULT_PALETTE,
      artworkType: item.artworkType || "abstract"
    };
  }

  // ------------------------------------------------------------------------
  // 3. PAINTERLY SVG ARTWORK GENERATOR
  // Creates a self-contained atmospheric canvas preview for each homage item
  // so the gallery looks complete right away without external image files.
  // ------------------------------------------------------------------------
  function createArtworkSVG(item, instancePrefix) {
    const { palette, artworkType } = resolveArtworkVisuals(item);
    const [c1, c2, c3, c4] = palette;

    // Prefix SVG IDs so the card preview and modal preview never clash.
    const uid = `${instancePrefix}-${item.id}`.replace(/[^a-zA-Z0-9_-]/g, "");

    // Subtle canvas linen texture shared across all compositions
    const textureDefs = `
      <filter id="grain-${uid}" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" result="noise" />
        <feColorMatrix type="saturate" values="0" in="noise" result="monoNoise" />
        <feComponentTransfer in="monoNoise" result="softNoise">
          <feFuncA type="linear" slope="0.065" />
        </feComponentTransfer>
        <feBlend in="SourceGraphic" in2="softNoise" mode="overlay" />
      </filter>
    `;

    // Composition: J. M. W. Turner — Radiant golden mist over luminous sea horizon
    if (artworkType === "turner-light") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="tsunsky-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c2}" />
              <stop offset="46%" stop-color="${c3}" />
              <stop offset="82%" stop-color="${c4}" />
              <stop offset="100%" stop-color="${c3}" />
            </linearGradient>
            <radialGradient id="tsunglow-${uid}" cx="54%" cy="54%" r="48%">
              <stop offset="0%" stop-color="#fff6dc" stop-opacity="0.95" />
              <stop offset="35%" stop-color="${c4}" stop-opacity="0.75" />
              <stop offset="72%" stop-color="${c3}" stop-opacity="0.25" />
              <stop offset="100%" stop-color="${c2}" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="tsea-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.75" />
              <stop offset="48%" stop-color="${c2}" stop-opacity="0.88" />
              <stop offset="100%" stop-color="${c1}" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#tsunsky-${uid})" />
            <!-- Atmospheric mist veils -->
            <ellipse cx="218" cy="156" rx="190" ry="118" fill="url(#tsunglow-${uid})" />
            <path d="M-20 82 C90 42, 185 110, 305 64 C350 48, 385 60, 420 74 L420 124 C320 96, 220 144, 108 112 C48 95, 10 112, -20 124 Z" fill="${c4}" opacity="0.34" />
            <path d="M-20 128 C78 106, 172 146, 290 118 C342 106, 382 114, 420 122 L420 162 L-20 162 Z" fill="${c2}" opacity="0.24" />
            <!-- Radiant veiled sun -->
            <circle cx="218" cy="144" r="30" fill="#fff7e2" opacity="0.88" />
            <!-- Hazy luminous ocean -->
            <rect y="176" width="400" height="124" fill="url(#tsea-${uid})" />
            <!-- Soft drifting sea spray & golden water sheen -->
            <ellipse cx="218" cy="204" rx="88" ry="18" fill="${c4}" opacity="0.46" />
            <ellipse cx="218" cy="236" rx="58" ry="10" fill="${c4}" opacity="0.3" />
            <path d="M0 190 Q112 178 214 192 T400 184 L400 206 L0 206 Z" fill="${c4}" opacity="0.28" />
            <!-- Faint distant vessel silhouette dissolved in mist -->
            <path d="M138 178 L156 178 L152 183 L141 183 Z" fill="${c1}" opacity="0.52" />
            <path d="M147 156 L147 178 M147 159 L155 174 L147 174 Z" stroke="${c1}" stroke-width="1.4" fill="${c1}" opacity="0.4" />
          </g>
        </svg>
      `;
    }

    // Composition: Marc Chagall — Sapphire starlit sky, glowing moon, poetic silhouettes
    if (artworkType === "chagall-dream") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="csky-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="52%" stop-color="${c2}" />
              <stop offset="100%" stop-color="#172756" />
            </linearGradient>
            <radialGradient id="cmoon-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.95" />
              <stop offset="45%" stop-color="${c4}" stop-opacity="0.32" />
              <stop offset="100%" stop-color="${c4}" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="cdream-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#d88d9c" stop-opacity="0.36" />
              <stop offset="100%" stop-color="#d88d9c" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#csky-${uid})" />
            <!-- Soft luminous clouds & rose-violet Chagall dream wash -->
            <circle cx="152" cy="146" r="102" fill="url(#cdream-${uid})" />
            <ellipse cx="292" cy="166" rx="115" ry="70" fill="${c3}" opacity="0.22" />
            <!-- Glowing moon and soft starlight -->
            <circle cx="304" cy="76" r="54" fill="url(#cmoon-${uid})" />
            <circle cx="304" cy="76" r="19" fill="${c4}" opacity="0.94" />
            <circle cx="84" cy="64" r="2.8" fill="${c4}" opacity="0.9" />
            <circle cx="136" cy="48" r="2" fill="#fff6da" opacity="0.85" />
            <circle cx="212" cy="62" r="2.5" fill="${c4}" opacity="0.85" />
            <circle cx="256" cy="120" r="2" fill="#fff6da" opacity="0.75" />
            <circle cx="62" cy="128" r="1.8" fill="${c4}" opacity="0.7" />
            <!-- Poetic drifting arc symbolizing floating lovers over sleeping rooftops -->
            <path d="M96 164 C138 112, 212 104, 254 132" fill="none" stroke="${c4}" stroke-width="2.5" stroke-linecap="round" opacity="0.45" />
            <ellipse cx="164" cy="136" rx="34" ry="14" transform="rotate(-14 164 136)" fill="#e7eefc" opacity="0.26" />
            <circle cx="188" cy="124" r="7" fill="${c4}" opacity="0.75" />
            <circle cx="174" cy="130" r="6.5" fill="#e6b0b8" opacity="0.72" />
            <!-- Quiet village rooftops along the lower horizon -->
            <path d="M0 248 L48 224 L84 244 L128 218 L170 246 L230 226 L282 248 L344 222 L400 246 L400 300 L0 300 Z" fill="#0b132b" opacity="0.94" />
            <!-- Warm tiny village windows -->
            <rect x="44" y="252" width="7" height="9" rx="1" fill="${c4}" opacity="0.78" />
            <rect x="124" y="248" width="8" height="10" rx="1" fill="${c4}" opacity="0.72" />
            <rect x="226" y="254" width="7" height="9" rx="1" fill="${c4}" opacity="0.68" />
            <rect x="338" y="250" width="8" height="10" rx="1" fill="${c4}" opacity="0.76" />
          </g>
        </svg>
      `;
    }

    // Composition: Auguste Rodin — Sculptural bronze shadow in an atelier beam of light
    if (artworkType === "rodin-atelier") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="rwall-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="58%" stop-color="#27211b" />
              <stop offset="100%" stop-color="#12100e" />
            </linearGradient>
            <linearGradient id="rbeam-${uid}" x1="15%" y1="0%" x2="78%" y2="100%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.48" />
              <stop offset="55%" stop-color="${c3}" stop-opacity="0.16" />
              <stop offset="100%" stop-color="${c3}" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="rbronze-${uid}" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stop-color="${c4}" />
              <stop offset="45%" stop-color="${c3}" />
              <stop offset="100%" stop-color="${c2}" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#rwall-${uid})" />
            <!-- Diagonal high studio window light shaft -->
            <polygon points="40,0 165,0 320,300 130,300" fill="url(#rbeam-${uid})" />
            <!-- Quiet stone plinth -->
            <rect x="132" y="218" width="136" height="82" fill="#221c17" />
            <rect x="124" y="210" width="152" height="12" fill="${c2}" />
            <!-- Contemplative sculpted bronze form -->
            <path d="M168 210 C158 176, 166 142, 186 122 C196 112, 214 114, 224 128 C236 146, 232 178, 240 210 Z" fill="url(#rbronze-${uid})" opacity="0.92" />
            <circle cx="204" cy="96" r="19" fill="url(#rbronze-${uid})" />
            <!-- Soft rim highlight along shoulder and brow -->
            <path d="M192 84 C198 78, 212 78, 218 86" fill="none" stroke="${c4}" stroke-width="2.5" opacity="0.7" />
            <path d="M174 148 C180 132, 192 122, 206 122" fill="none" stroke="${c4}" stroke-width="2.5" opacity="0.52" />
          </g>
        </svg>
      `;
    }

    // Composition: Kim Hong-do — Warm Joseon silk-paper ink wash with willow boughs and golden orioles
    if (artworkType === "kimhongdo-orioles") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="kpaper-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" />
              <stop offset="68%" stop-color="${c3}" />
              <stop offset="100%" stop-color="#b6a98b" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#kpaper-${uid})" />
            <!-- Soft distant ink-wash hillside -->
            <path d="M0 245 Q110 218 228 242 T400 228 L400 300 L0 300 Z" fill="${c2}" opacity="0.24" />
            <path d="M0 268 Q135 246 270 268 T400 258 L400 300 L0 300 Z" fill="${c1}" opacity="0.32" />
            <!-- Graceful sweeping willow trunk & branches in Joseon ink wash -->
            <path d="M352 300 C338 225, 318 158, 286 92 C264 46, 232 22, 186 12" fill="none" stroke="${c1}" stroke-width="11" stroke-linecap="round" opacity="0.82" />
            <path d="M294 110 C248 86, 198 78, 134 94" fill="none" stroke="${c1}" stroke-width="5" stroke-linecap="round" opacity="0.72" />
            <!-- Trailing willow fronds -->
            <path d="M244 82 C230 132, 224 176, 212 224 M210 82 C194 128, 188 172, 174 212 M168 88 C154 128, 144 162, 136 196 M276 94 C266 144, 260 184, 250 228" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round" opacity="0.6" />
            <!-- Pair of small golden orioles perched among willow branches -->
            <ellipse cx="196" cy="84" rx="8" ry="4.5" transform="rotate(-14 196 84)" fill="#d6a53d" />
            <circle cx="203" cy="81" r="2.8" fill="#d6a53d" />
            <ellipse cx="156" cy="96" rx="7.5" ry="4" transform="rotate(10 156 96)" fill="#d6a53d" />
            <circle cx="149" cy="94" r="2.6" fill="#d6a53d" />
            <!-- Quiet red artist seal stamp in the corner -->
            <rect x="44" y="54" width="14" height="22" rx="1.5" fill="#9c3b2e" opacity="0.78" />
          </g>
        </svg>
      `;
    }

    // Composition: Fan Kuan — Monumental Song dynasty ink mountain rising from mist
    if (artworkType === "fankuan-mountains") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="fsky-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" />
              <stop offset="72%" stop-color="${c3}" />
              <stop offset="100%" stop-color="#878d88" />
            </linearGradient>
            <linearGradient id="fmist-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0" />
              <stop offset="55%" stop-color="${c4}" stop-opacity="0.78" />
              <stop offset="100%" stop-color="${c4}" stop-opacity="0" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#fsky-${uid})" />
            <!-- Monumental central Song mountain massif -->
            <path d="M96 245 L116 112 C132 58, 168 28, 204 24 C242 26, 272 58, 286 116 L308 245 Z" fill="${c2}" opacity="0.92" />
            <path d="M138 230 L152 104 C166 56, 186 38, 204 34 C228 42, 246 72, 258 122 L274 230 Z" fill="${c1}" opacity="0.56" />
            <!-- Delicate white thread waterfall descending the cliff face -->
            <path d="M236 106 C235 142, 238 176, 236 214" fill="none" stroke="${c4}" stroke-width="2.6" opacity="0.88" />
            <!-- Drifting cloud & mist belt separating peak from foothills -->
            <rect y="176" width="400" height="62" fill="url(#fmist-${uid})" />
            <!-- Foreground ink boulders and pine ridges -->
            <path d="M0 240 Q74 212 152 246 T300 238 T400 226 L400 300 L0 300 Z" fill="${c1}" opacity="0.88" />
            <path d="M0 264 Q120 242 238 272 T400 256 L400 300 L0 300 Z" fill="#121516" />
          </g>
        </svg>
      `;
    }

    // Composition: Caravaggio — Dramatic tenebrism, piercing spotlight over deep baroque shadow
    if (artworkType === "caravaggio-shadow") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <radialGradient id="cspot-${uid}" cx="64%" cy="38%" r="54%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.92" />
              <stop offset="32%" stop-color="${c3}" stop-opacity="0.55" />
              <stop offset="68%" stop-color="${c2}" stop-opacity="0.22" />
              <stop offset="100%" stop-color="${c1}" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="cdrapery-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#6c231c" />
              <stop offset="55%" stop-color="${c2}" />
              <stop offset="100%" stop-color="${c1}" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <!-- Deep velvety tenebrist void -->
            <rect width="400" height="300" fill="${c1}" />
            <!-- High dramatic diagonal shaft of baroque light -->
            <polygon points="220,0 382,0 240,300 94,300" fill="${c4}" opacity="0.09" />
            <circle cx="246" cy="118" r="150" fill="url(#cspot-${uid})" />
            <!-- Illuminated crimson velvet drapery folds -->
            <path d="M-10 300 C46 218, 128 164, 224 166 C284 168, 344 214, 410 300 Z" fill="url(#cdrapery-${uid})" />
            <path d="M126 298 C164 232, 208 188, 256 174" fill="none" stroke="${c4}" stroke-width="5" stroke-linecap="round" opacity="0.42" />
            <path d="M188 300 C222 246, 256 208, 294 190" fill="none" stroke="${c3}" stroke-width="4" stroke-linecap="round" opacity="0.48" />
            <!-- Luminous focal highlight -->
            <ellipse cx="242" cy="126" rx="34" ry="22" transform="rotate(-18 242 126)" fill="${c4}" opacity="0.34" />
          </g>
        </svg>
      `;
    }

    // Composition: Camille Corot — Silvery-sage morning mist, soft woodland canopy, serene river
    if (artworkType === "corot-mist") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="mistsky-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c3}" />
              <stop offset="58%" stop-color="${c4}" />
              <stop offset="100%" stop-color="#d5d9ce" />
            </linearGradient>
            <linearGradient id="mistriver-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.82" />
              <stop offset="56%" stop-color="${c3}" stop-opacity="0.85" />
              <stop offset="100%" stop-color="${c2}" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="190" fill="url(#mistsky-${uid})" />
            <!-- Soft hazy morning sun behind pale clouds -->
            <circle cx="246" cy="118" r="46" fill="#f7f2e4" opacity="0.58" />
            <!-- Distant misty woodland bank -->
            <path d="M0 172 Q96 144 198 164 T400 156 L400 190 L0 190 Z" fill="${c2}" opacity="0.55" />
            <!-- Serene reflecting river -->
            <rect y="184" width="400" height="116" fill="url(#mistriver-${uid})" />
            <ellipse cx="246" cy="214" rx="74" ry="12" fill="#f5efe1" opacity="0.46" />
            <!-- Signature Corot feathery silver-green trees on the left bank -->
            <circle cx="96" cy="126" r="54" fill="${c1}" opacity="0.72" />
            <circle cx="144" cy="144" r="38" fill="${c2}" opacity="0.7" />
            <circle cx="52" cy="152" r="42" fill="${c1}" opacity="0.8" />
            <path d="M98 158 C94 194, 88 228, 84 260 M136 164 C132 194, 128 220, 124 246" fill="none" stroke="${c1}" stroke-width="5" stroke-linecap="round" opacity="0.85" />
            <!-- Quiet grassy foreground bank -->
            <path d="M0 236 C78 230, 152 252, 218 300 L0 300 Z" fill="${c1}" opacity="0.86" />
          </g>
        </svg>
      `;
    }

    // Composition A: Munch Study #19 — Twilight fjord, glowing horizon, sweeping shore
    if (artworkType === "munch-19") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="sky-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="48%" stop-color="${c2}" />
              <stop offset="78%" stop-color="${c3}" />
              <stop offset="100%" stop-color="${c4}" />
            </linearGradient>
            <linearGradient id="water-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c3}" stop-opacity="0.78" />
              <stop offset="42%" stop-color="${c2}" stop-opacity="0.9" />
              <stop offset="100%" stop-color="${c1}" />
            </linearGradient>
            <radialGradient id="glow-${uid}" cx="62%" cy="52%" r="36%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.92" />
              <stop offset="50%" stop-color="${c3}" stop-opacity="0.35" />
              <stop offset="100%" stop-color="${c3}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <!-- Layered Nordic dusk sky -->
            <rect width="400" height="175" fill="url(#sky-${uid})" />
            <ellipse cx="248" cy="148" rx="150" ry="72" fill="url(#glow-${uid})" />
            <!-- Soft expressive Munch-inspired sky bands -->
            <path d="M-10 68 C85 38, 195 92, 310 56 C355 42, 385 52, 412 64 L412 96 C340 78, 225 118, 120 88 C62 72, 20 86, -10 95 Z" fill="${c3}" opacity="0.38" />
            <path d="M-10 112 C95 94, 190 132, 315 104 C355 95, 388 102, 412 110 L412 132 C330 124, 215 148, 105 128 C55 118, 18 128, -10 136 Z" fill="${c4}" opacity="0.3" />
            <!-- Low sunset orb -->
            <circle cx="252" cy="148" r="22" fill="${c4}" opacity="0.88" />
            <!-- Distant fjord headland -->
            <path d="M0 165 Q92 138 190 156 T400 152 L400 176 L0 176 Z" fill="${c1}" opacity="0.86" />
            <!-- Still evening water -->
            <rect y="168" width="400" height="132" fill="url(#water-${uid})" />
            <!-- Shimmering water reflection column -->
            <path d="M234 170 Q252 215 244 298 L266 298 Q258 215 272 170 Z" fill="${c4}" opacity="0.48" />
            <path d="M222 195 H282 M230 218 H274 M236 244 H268 M242 270 H262" stroke="${c4}" stroke-width="3" stroke-linecap="round" opacity="0.45" />
            <!-- Curved shoreline silhouette -->
            <path d="M-10 212 C75 204, 138 232, 185 305 L-10 305 Z" fill="#14131c" opacity="0.92" />
            <path d="M-10 226 C64 222, 118 248, 152 305 L-10 305 Z" fill="${c2}" opacity="0.24" />
          </g>
        </svg>
      `;
    }

    // Composition B: Munch Moonlight / Study #20 — Pine shadows, warm moonbeam reflection, quiet window glow
    if (artworkType === "munch-20") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="night-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="56%" stop-color="${c2}" />
              <stop offset="100%" stop-color="#11191c" />
            </linearGradient>
            <radialGradient id="moon-${uid}" cx="50%" cy="32%" r="36%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.9" />
              <stop offset="45%" stop-color="${c3}" stop-opacity="0.34" />
              <stop offset="100%" stop-color="${c3}" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="pillar-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.82" />
              <stop offset="65%" stop-color="${c3}" stop-opacity="0.46" />
              <stop offset="100%" stop-color="${c3}" stop-opacity="0.1" />
            </linearGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#night-${uid})" />
            <circle cx="200" cy="96" r="108" fill="url(#moon-${uid})" />
            <!-- Soft moon disk -->
            <circle cx="200" cy="92" r="24" fill="${c4}" opacity="0.92" />
            <!-- Quiet horizon band -->
            <rect y="168" width="400" height="132" fill="${c1}" opacity="0.84" />
            <path d="M0 172 Q125 162 200 170 T400 166 L400 180 L0 180 Z" fill="${c2}" opacity="0.65" />
            <!-- Signature Munch vertical moon-pillar reflection -->
            <path d="M188 172 C180 214, 184 258, 174 300 L226 300 C216 258, 220 214, 212 172 Z" fill="url(#pillar-${uid})" />
            <ellipse cx="200" cy="196" rx="28" ry="5" fill="${c4}" opacity="0.4" />
            <ellipse cx="200" cy="226" rx="22" ry="4" fill="${c4}" opacity="0.32" />
            <ellipse cx="200" cy="258" rx="18" ry="3.5" fill="${c3}" opacity="0.28" />
            <!-- Framing dark pines / quiet interior sill on left and right -->
            <path d="M0 0 H74 C66 95, 86 190, 56 300 H0 Z" fill="#0d1316" opacity="0.9" />
            <path d="M400 0 H326 C338 90, 316 188, 348 300 H400 Z" fill="#0d1316" opacity="0.88" />
            <!-- Warm distant window glow nestled in the left hillside -->
            <rect x="88" y="148" width="16" height="20" rx="2" fill="${c4}" opacity="0.82" />
            <rect x="82" y="142" width="28" height="32" rx="6" fill="${c3}" opacity="0.22" />
          </g>
        </svg>
      `;
    }

    // Composition C: Van Gogh Night Study — Rhythmic cobalt sky currents & cypress silhouettes
    if (artworkType === "vangogh-night") {
      return `
        <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
          <defs>
            ${textureDefs}
            <linearGradient id="vgsky-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${c1}" />
              <stop offset="55%" stop-color="${c2}" />
              <stop offset="100%" stop-color="#192a4d" />
            </linearGradient>
            <radialGradient id="star-${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="${c4}" stop-opacity="0.96" />
              <stop offset="45%" stop-color="${c4}" stop-opacity="0.32" />
              <stop offset="100%" stop-color="${c4}" stop-opacity="0" />
            </radialGradient>
          </defs>
          <g filter="url(#grain-${uid})">
            <rect width="400" height="300" fill="url(#vgsky-${uid})" />
            <!-- Swirling night currents -->
            <path d="M-20 128 C65 76, 152 152, 232 108 C286 78, 344 92, 420 62" fill="none" stroke="${c3}" stroke-width="18" stroke-linecap="round" opacity="0.38" />
            <path d="M12 162 C98 112, 184 188, 268 142 C318 115, 362 124, 415 104" fill="none" stroke="${c3}" stroke-width="11" stroke-linecap="round" stroke-dasharray="28 14" opacity="0.46" />
            <path d="M150 96 C178 66, 224 72, 222 104 C220 130, 184 134, 178 112" fill="none" stroke="${c4}" stroke-width="6" stroke-linecap="round" opacity="0.52" />
            <!-- Glowing stars & crescent moon -->
            <circle cx="316" cy="70" r="46" fill="url(#star-${uid})" />
            <path d="M324 50 A20 20 0 1 0 324 90 A14 14 0 1 1 324 50 Z" fill="${c4}" />
            <circle cx="118" cy="74" r="32" fill="url(#star-${uid})" />
            <circle cx="118" cy="74" r="6" fill="${c4}" />
            <circle cx="222" cy="56" r="24" fill="url(#star-${uid})" />
            <circle cx="222" cy="56" r="4.5" fill="${c4}" />
            <circle cx="264" cy="134" r="20" fill="url(#star-${uid})" />
            <circle cx="264" cy="134" r="3.5" fill="${c4}" />
            <!-- Rolling hills -->
            <path d="M0 226 Q115 190 232 222 T400 206 L400 300 L0 300 Z" fill="#101a30" />
            <path d="M0 248 Q145 224 268 250 T400 236 L400 300 L0 300 Z" fill="#0b1121" />
            <!-- Tall flame-like cypress tree silhouettes -->
            <path d="M58 300 C48 228, 66 135, 84 82 C92 118, 98 156, 108 128 C112 184, 118 242, 110 300 Z" fill="#090e1a" />
            <path d="M116 300 C114 252, 126 200, 138 172 C146 206, 152 252, 146 300 Z" fill="#0b1220" />
          </g>
        </svg>
      `;
    }

    // Fallback composition for any future artist homages added to js/data.js
    return `
      <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttribute(item.title)} artwork preview">
        <defs>
          ${textureDefs}
          <linearGradient id="abs-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="55%" stop-color="${c2}" />
            <stop offset="100%" stop-color="${c3}" />
          </linearGradient>
          <radialGradient id="absglow-${uid}" cx="58%" cy="42%" r="48%">
            <stop offset="0%" stop-color="${c4}" stop-opacity="0.8" />
            <stop offset="100%" stop-color="${c4}" stop-opacity="0" />
          </radialGradient>
        </defs>
        <g filter="url(#grain-${uid})">
          <rect width="400" height="300" fill="url(#abs-${uid})" />
          <circle cx="235" cy="126" r="128" fill="url(#absglow-${uid})" />
          <path d="M0 205 Q120 170 250 198 T400 185 L400 300 L0 300 Z" fill="${c1}" opacity="0.72" />
          <path d="M40 120 C140 80, 260 160, 360 112" fill="none" stroke="${c4}" stroke-width="5" stroke-linecap="round" opacity="0.45" />
        </g>
      </svg>
    `;
  }

  // Helper to safely escape double quotes inside SVG attribute strings
  function escapeAttribute(text) {
    return String(text || "").replace(/"/g, "&quot;");
  }

  // Build a cache-friendly image URL using IMAGE_CACHE_VERSION from js/data.js
  function getVersionedImageUrl(imagePath) {
    if (typeof imagePath !== "string") return "";
    const trimmed = imagePath.trim();
    if (!trimmed) return "";
    if (/^data:/i.test(trimmed)) return trimmed;

    const version =
      typeof IMAGE_CACHE_VERSION === "string" && IMAGE_CACHE_VERSION.trim()
        ? IMAGE_CACHE_VERSION.trim()
        : "";
    if (!version) return trimmed;

    const separator = trimmed.includes("?") ? "&" : "?";
    return `${trimmed}${separator}v=${encodeURIComponent(version)}`;
  }

  // Render an artwork image from ./images/ if present, falling back seamlessly
  // to the built-in painterly SVG when the file hasn't been added yet.
  function renderArtworkIntoStage(stageEl, item, instancePrefix) {
    const versionedSrc = getVersionedImageUrl(item.image);
    if (!versionedSrc) {
      stageEl.innerHTML = createArtworkSVG(item, instancePrefix);
      return;
    }

    const img = document.createElement("img");
    img.className = "artwork-img";
    img.src = versionedSrc;
    img.alt = `${item.title} — ${item.artist}`;
    img.draggable = false;
    img.loading = instancePrefix === "card" ? "lazy" : "eager";
    img.decoding = "async";

    img.addEventListener("error", () => {
      stageEl.innerHTML = createArtworkSVG(item, instancePrefix);
    });

    stageEl.innerHTML = "";
    stageEl.appendChild(img);
  }

  // Helper to check whether a YouTube URL is a valid http(s) link (and not empty or a placeholder)
  function isValidYouTubeUrl(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;

    // Require an explicit http:// or https:// prefix so relative paths never cause 404s
    if (!/^https?:\/\//i.test(trimmed)) {
      return false;
    }

    // Reject bracketed or template placeholder strings
    if (/[\[\]]/.test(trimmed) || /(PASTE_|REPLACE_|YOUR_VIDEO_ID)/i.test(trimmed)) {
      return false;
    }

    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }

  // Extract the 11-character YouTube video ID from watch?v=, youtu.be/, shorts/, embed/, or live/ URLs
  function extractYouTubeVideoId(url) {
    if (!isValidYouTubeUrl(url)) return "";
    const trimmed = url.trim();

    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
      let candidate = "";

      if (host === "youtu.be") {
        candidate = parsed.pathname.split("/").filter(Boolean)[0] || "";
      } else if (
        host === "youtube.com" ||
        host === "m.youtube.com" ||
        host === "music.youtube.com" ||
        host === "youtube-nocookie.com"
      ) {
        if (parsed.pathname === "/watch") {
          candidate = parsed.searchParams.get("v") || "";
        } else {
          const segments = parsed.pathname.split("/").filter(Boolean);
          const prefix = (segments[0] || "").toLowerCase();
          if (["embed", "shorts", "live", "v"].includes(prefix) && segments[1]) {
            candidate = segments[1];
          }
        }
      }

      return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : "";
    } catch {
      return "";
    }
  }

  // Build a clean watch URL for opening YouTube directly in a new tab
  function getYouTubeWatchUrl(url) {
    const videoId = extractYouTubeVideoId(url);
    if (videoId) {
      return `https://www.youtube.com/watch?v=${videoId}`;
    }
    return isValidYouTubeUrl(url) ? url.trim() : "";
  }

  // Build a privacy-enhanced embed URL for in-modal playback
  function getYouTubeEmbedUrl(videoId) {
    if (!videoId) return "";
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`;
  }

  // YouTube iframes require an http(s) origin; over file:/// they fail with Error 153
  function canUseYouTubeEmbed() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  // Pause background gallery BGM cleanly when a YouTube session starts
  function pauseGalleryBgmIfPlaying() {
    if (galleryAudio && !galleryAudio.paused) {
      galleryAudio.pause();
    }
  }

  // Open a YouTube watch URL safely in a new tab
  function openYouTubeInNewTab(url) {
    const watchUrl = getYouTubeWatchUrl(url);
    if (!watchUrl) return false;
    pauseGalleryBgmIfPlaying();
    window.open(watchUrl, "_blank", "noopener,noreferrer");
    return true;
  }

  // Handle clicks / keyboard activation specifically on a card's framed artwork:
  // Always stay inside the gallery site by opening the existing detail modal
  // (auto-starting the in-frame YouTube player when available over http/https).
  function handleCardFrameActivate(item, triggerEl, fallbackCardEl) {
    const videoId = extractYouTubeVideoId(item.youtubeUrl);
    const shouldPlayInModal = Boolean(videoId && canUseYouTubeEmbed());
    openModal(item, triggerEl || fallbackCardEl, {
      autoplayVideo: shouldPlayInModal
    });
  }

  // Classify each artist as "eastern" (East Asian / Joseon ink & court) or "western"
  function getArtistSchool(artistName, item) {
    if (item && (item.school === "eastern" || item.school === "western")) {
      return item.school;
    }
    const raw = String(artistName || "").trim();
    if (!raw || raw.toLowerCase() === "all") return null;

    const key = raw.toLowerCase();
    const easternKeywords = [
      "kim hong",
      "shin yun",
      "jeong seon",
      "an gyeon",
      "joseon",
      "fan kuan",
      "guo xi",
      "hokusai",
      "hiroshige",
      "qi baishi",
      "bada shanren"
    ];
    if (
      easternKeywords.some((kw) => key.includes(kw)) ||
      /정선|안견|김정희|신윤복|김홍도|이인상|심사정|범관|동양|조선/.test(raw)
    ) {
      return "eastern";
    }
    return "western";
  }

  /**
   * Assign progressive tonal steps (--tone: 0 -> 0.85) per art school
   * (capped at 0.85 so the lightest chip keeps crisp text contrast).
   */
  function applySchoolToneGradient(buttons, getSchool) {
    const groups = {
      western: [],
      eastern: []
    };

    buttons.forEach((btn) => {
      const school = getSchool(btn);
      if (school === "western" || school === "eastern") {
        btn.dataset.school = school;
        groups[school].push(btn);
      } else {
        btn.removeAttribute("data-school");
        btn.removeAttribute("data-school-order");
        btn.style.removeProperty("--tone");
      }
    });

    Object.entries(groups).forEach(([school, groupButtons]) => {
      const total = groupButtons.length;
      groupButtons.forEach((btn, idx) => {
        const ratio = total <= 1 ? 0 : (idx / (total - 1)) * 0.85;
        btn.style.setProperty("--tone", ratio.toFixed(3));
        btn.dataset.schoolOrder = String(idx + 1);
        btn.dataset.school = school;
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. SYNC ARTIST FILTER BUTTONS & UPDATE COUNTS FROM js/data.js
  // Groups Western (amber/gold gradient) and Eastern (celadon/jade gradient)
  // artist buttons cleanly and applies --tone steps (0 -> 0.85) per school.
  // ------------------------------------------------------------------------
  function syncArtistFilters() {
    const existingArtists = new Set(
      filterButtons.map((button) => button.dataset.artist)
    );

    const westernArtists = [];
    const easternArtists = [];

    archiveItems.forEach((item) => {
      if (!item.artist || existingArtists.has(item.artist)) return;
      existingArtists.add(item.artist);

      const school = getArtistSchool(item.artist, item);
      if (school === "eastern") {
        easternArtists.push(item.artist);
      } else if (school === "western") {
        westernArtists.push(item.artist);
      }
    });

    function appendSchoolButtons(artistList, school) {
      artistList.forEach((artistName) => {
        const newButton = document.createElement("button");
        newButton.type = "button";
        newButton.className = "filter-btn";
        newButton.dataset.artist = artistName;
        newButton.dataset.school = school;
        newButton.setAttribute("aria-pressed", "false");

        const nameSpan = document.createElement("span");
        nameSpan.textContent = artistName;

        const countSpan = document.createElement("span");
        countSpan.className = "filter-count";
        countSpan.dataset.countFor = artistName;
        countSpan.textContent = "0";

        newButton.append(nameSpan, countSpan);
        filterBar.appendChild(newButton);
        filterButtons.push(newButton);
      });
    }

    appendSchoolButtons(westernArtists, "western");
    appendSchoolButtons(easternArtists, "eastern");

    applySchoolToneGradient(filterButtons, (btn) => {
      const explicit = (btn.dataset.school || btn.dataset.category || "").toLowerCase();
      if (explicit.includes("western") || explicit.includes("서양")) return "western";
      if (explicit.includes("eastern") || explicit.includes("동양") || explicit.includes("조선")) {
        return "eastern";
      }
      return getArtistSchool(btn.dataset.artist || "");
    });
  }

  function updateFilterCounts() {
    filterButtons.forEach((button) => {
      const artistName = button.dataset.artist;
      const countBadge = button.querySelector(".filter-count");
      if (!countBadge) return;

      const count =
        artistName === "All"
          ? archiveItems.length
          : archiveItems.filter((item) => item.artist === artistName).length;

      countBadge.textContent = String(count);
    });
  }

  // ------------------------------------------------------------------------
  // 5. RENDER ART CARDS INTO THE GALLERY GRID
  // ------------------------------------------------------------------------
  function renderGallery(artistFilter) {
    // Filter the archive list based on the selected artist button
    const visibleItems =
      artistFilter === "All"
        ? archiveItems
        : archiveItems.filter((item) => item.artist === artistFilter);

    // Update the quiet status line above the grid
    const studyLabel = visibleItems.length === 1 ? "study" : "studies";
    if (artistFilter === "All") {
      galleryStatus.textContent = `Showing all ${visibleItems.length} archived homage ${studyLabel}`;
    } else {
      galleryStatus.textContent = `Showing ${visibleItems.length} homage ${studyLabel} for ${artistFilter}`;
    }

    // Clear any previously rendered cards before adding the new set
    galleryGrid.innerHTML = "";

    // Show a calm gallery notice if this artist does not have studies yet
    if (visibleItems.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "empty-state";

      const heading = document.createElement("h2");
      heading.className = "empty-state-title";
      heading.textContent = `No ${artistFilter} Studies Archived Yet`;

      const message = document.createElement("p");
      message.className = "empty-state-text";
      message.textContent =
        "New homage pieces for this painter are currently being prepared. Add entries in js/data.js or return to the full collection.";

      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn-secondary";
      resetBtn.textContent = "View All Homage Studies";
      resetBtn.addEventListener("click", () => setActiveFilter("All"));

      emptyBox.append(heading, message, resetBtn);
      galleryGrid.appendChild(emptyBox);
      return;
    }

    // Build and append one framed gallery card for each matching item
    visibleItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "art-card surface-3d";

      // Top framed canvas preview:
      // Always stays inside the site—clicking .card-frame-wrap opens the existing
      // detail modal (starting in-frame video playback when a YouTube video ID is available).
      const hasValidYoutubeUrl = isValidYouTubeUrl(item.youtubeUrl);
      const youtubeWatchUrl = hasValidYoutubeUrl
        ? getYouTubeWatchUrl(item.youtubeUrl)
        : "";

      const frameWrap = document.createElement("div");
      frameWrap.className =
        hasValidYoutubeUrl && youtubeWatchUrl
          ? "card-frame-wrap has-youtube"
          : "card-frame-wrap";
      frameWrap.tabIndex = 0;
      frameWrap.setAttribute("role", "button");

      const canvasMat = document.createElement("div");
      canvasMat.className = "canvas-mat";

      const artStage = document.createElement("div");
      artStage.className = "card-artwork-stage";

      const mediaSlot = document.createElement("div");
      mediaSlot.className = "artwork-media-slot";
      renderArtworkIntoStage(mediaSlot, item, "card");
      artStage.appendChild(mediaSlot);

      if (hasValidYoutubeUrl && youtubeWatchUrl) {
        frameWrap.dataset.youtubeUrl = youtubeWatchUrl;
        frameWrap.title = "Open study & play video in gallery modal";
        frameWrap.setAttribute(
          "aria-label",
          `Open ${item.title} study modal and play homage video`
        );

        const playBadge = document.createElement("span");
        playBadge.className = "frame-play-badge";
        playBadge.setAttribute("aria-hidden", "true");
        playBadge.innerHTML = `
          <svg viewBox="0 0 24 24" focusable="false">
            <path fill="currentColor" d="M8.5 5.6v12.8L18.8 12 8.5 5.6Z" />
          </svg>
          <span>Play in Gallery</span>
        `;
        artStage.appendChild(playBadge);
      } else {
        frameWrap.title = "Inspect study details";
        frameWrap.setAttribute(
          "aria-label",
          `Inspect ${item.title} by ${item.artist}`
        );
      }

      frameWrap.addEventListener("click", (event) => {
        event.stopPropagation();
        handleCardFrameActivate(item, frameWrap, card);
      });
      frameWrap.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          handleCardFrameActivate(item, frameWrap, card);
        }
      });

      canvasMat.appendChild(artStage);
      frameWrap.appendChild(canvasMat);

      // Bottom museum placard with artist, title, mood, and note preview
      // Dedicated click/keyboard region that always opens the detail modal.
      const placard = document.createElement("div");
      placard.className = "card-placard";
      placard.tabIndex = 0;
      placard.setAttribute("role", "button");
      placard.setAttribute(
        "aria-label",
        `Inspect study details for ${item.title} by ${item.artist}`
      );

      const artistRow = document.createElement("div");
      artistRow.className = "card-artist-row";

      const artistEl = document.createElement("span");
      artistEl.className = "card-artist";
      artistEl.textContent = item.artist;

      const idEl = document.createElement("span");
      idEl.className = "card-study-id";
      idEl.textContent = item.id;

      artistRow.append(artistEl, idEl);

      const titleEl = document.createElement("h2");
      titleEl.className = "card-title title-3d heading-3d";
      titleEl.textContent = item.title;

      const moodEl = document.createElement("p");
      moodEl.className = "card-mood";
      moodEl.textContent = item.mood;

      const footerCue = document.createElement("div");
      footerCue.className = "card-footer-cue";

      const cueText = document.createElement("span");
      cueText.textContent = hasValidYoutubeUrl
        ? "Inspect Study & YouTube Link"
        : "Inspect Study · YouTube Link Coming Soon";

      const cueArrow = document.createElement("span");
      cueArrow.className = "card-arrow";
      cueArrow.setAttribute("aria-hidden", "true");
      cueArrow.textContent = "→";

      footerCue.append(cueText, cueArrow);

      // Only render the note preview on the card if a note is provided
      const trimmedNote = typeof item.note === "string" ? item.note.trim() : "";
      if (trimmedNote) {
        const noteEl = document.createElement("p");
        noteEl.className = "card-note-preview text-3d-soft";
        noteEl.textContent = trimmedNote;
        placard.append(artistRow, titleEl, moodEl, noteEl, footerCue);
      } else {
        placard.append(artistRow, titleEl, moodEl, footerCue);
      }

      placard.addEventListener("click", (event) => {
        event.stopPropagation();
        openModal(item, placard);
      });
      placard.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          openModal(item, placard);
        }
      });

      card.append(frameWrap, placard);
      galleryGrid.appendChild(card);
    });

    const youtubeFrameCount = galleryGrid.querySelectorAll(
      ".card-frame-wrap.has-youtube"
    ).length;
    console.info(
      `[Gallery] Rendered ${visibleItems.length} cards (${youtubeFrameCount} with in-modal YouTube playback).`
    );
  }

  // ------------------------------------------------------------------------
  // 6. HANDLE ARTIST FILTER BUTTONS
  // ------------------------------------------------------------------------
  function setActiveFilter(artistName) {
    activeArtist = artistName;

    // Update visual highlight and accessibility state on every filter button
    filterButtons.forEach((button) => {
      const isSelected = button.dataset.artist === artistName;
      button.classList.toggle("is-active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    renderGallery(activeArtist);
  }

  // Event delegation handles clicks for both initial and dynamically added artist buttons
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    setActiveFilter(button.dataset.artist);
  });

  // ------------------------------------------------------------------------
  // 7. OPEN & CLOSE THE DETAIL MODAL (with in-frame YouTube playback support)
  // ------------------------------------------------------------------------
  function setModalMediaMode(item, showVideo) {
    if (!item || !modalArtwork) return;

    const videoId = extractYouTubeVideoId(item.youtubeUrl);
    const watchUrl = getYouTubeWatchUrl(item.youtubeUrl);
    const canEmbed = Boolean(videoId && canUseYouTubeEmbed());
    const shouldPlayVideo = Boolean(showVideo && canEmbed);

    isModalVideoActive = shouldPlayVideo;
    modalArtwork.classList.toggle("is-video-mode", shouldPlayVideo);

    if (shouldPlayVideo) {
      pauseGalleryBgmIfPlaying();
      const iframe = document.createElement("iframe");
      iframe.className = "modal-youtube-iframe";
      iframe.src = getYouTubeEmbedUrl(videoId);
      iframe.title = `${item.title} — YouTube video player`;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;

      modalArtwork.innerHTML = "";
      modalArtwork.appendChild(iframe);
    } else {
      renderArtworkIntoStage(modalArtwork, item, "modal");
    }

    if (modalFrame) {
      modalFrame.classList.toggle("is-clickable-video", Boolean(watchUrl && !shouldPlayVideo));
      if (watchUrl && !shouldPlayVideo) {
        modalFrame.title = canEmbed
          ? "Click to play homage video in frame"
          : "Click to open homage video on YouTube";
      } else {
        modalFrame.removeAttribute("title");
      }
    }

    if (modalPlayerBar && modalPlayerToggle && modalPlayerFallback) {
      if (canEmbed) {
        modalPlayerBar.hidden = false;
        modalPlayerToggle.textContent = shouldPlayVideo
          ? "View Framed Artwork"
          : "▶ Play Video in Frame";
        modalPlayerFallback.href = watchUrl;
        modalPlayerFallback.hidden = !shouldPlayVideo;
      } else {
        modalPlayerBar.hidden = true;
        modalPlayerFallback.hidden = true;
      }
    }
  }

  function openModal(item, triggerElement, options = {}) {
    // Remember which card was focused so we can restore focus on close
    lastFocusedElement = triggerElement || document.activeElement;
    activeModalItem = item;

    // Populate modal fields from the clicked homage item
    setModalMediaMode(item, Boolean(options.autoplayVideo));
    modalArtist.textContent = `${item.artist} · Archive ID: ${item.id}`;
    modalTitle.textContent = item.title;
    modalMood.textContent = item.mood;

    // Show the brief mood-matched music note right below Atmosphere & Mood
    ensureModalMusicNoteBlock();
    const musicNoteText = getMusicNoteText(item);
    if (modalMusicNoteBlock && modalMusicNote) {
      if (musicNoteText) {
        modalMusicNote.textContent = musicNoteText;
        modalMusicNoteBlock.hidden = false;
      } else {
        modalMusicNote.textContent = "";
        modalMusicNoteBlock.hidden = true;
      }
    }

    // Show the curatorial note, or a calm placeholder if left blank
    const trimmedNote = typeof item.note === "string" ? item.note.trim() : "";
    modalNote.textContent =
      trimmedNote || "No additional curatorial note recorded for this study yet.";
    modalNote.classList.toggle("is-empty", !trimmedNote);

    // Render the cohesive multi-paragraph narrative only when present
    ensureModalStoryBlock();
    const narrativeParagraphs = getNarrativeParagraphs(item);
    if (modalStoryBlock && modalStory) {
      modalStory.innerHTML = "";
      if (narrativeParagraphs.length > 0) {
        narrativeParagraphs.forEach((paragraphText) => {
          const paragraphEl = document.createElement("p");
          paragraphEl.textContent = paragraphText;
          modalStory.appendChild(paragraphEl);
        });
        modalStoryBlock.hidden = false;
      } else {
        modalStoryBlock.hidden = true;
      }
    }

    // Render curated Signature Works directly below the story section
    ensureModalWorksBlock();
    const curatedWorks = Array.isArray(item.works)
      ? item.works.filter(
          (work) => work && typeof work.title === "string" && work.title.trim().length > 0
        )
      : [];

    if (modalWorksBlock && modalWorksList) {
      modalWorksList.innerHTML = "";
      if (curatedWorks.length > 0) {
        curatedWorks.forEach((work, index) => {
          const listItem = document.createElement("li");
          listItem.className = "modal-work-item";

          const headerRow = document.createElement("div");
          headerRow.className = "modal-work-header";

          const indexBadge = document.createElement("span");
          indexBadge.className = "modal-work-index";
          indexBadge.textContent = String(index + 1).padStart(2, "0");

          const titleEl = document.createElement("h3");
          titleEl.className = "modal-work-title";
          titleEl.textContent = work.title.trim();

          headerRow.append(indexBadge, titleEl);
          listItem.appendChild(headerRow);

          const trimmedDesc =
            typeof work.description === "string" ? work.description.trim() : "";
          if (trimmedDesc) {
            const descEl = document.createElement("p");
            descEl.className = "modal-work-desc text-3d-soft";
            descEl.textContent = trimmedDesc;
            listItem.appendChild(descEl);
          }

          modalWorksList.appendChild(listItem);
        });
        modalWorksBlock.hidden = false;
      } else {
        modalWorksBlock.hidden = true;
      }
    }

    // Configure the YouTube button safely using isValidYouTubeUrl():
    // enable target="_blank" for valid http(s) URLs, or disable broken navigation otherwise.
    if (isValidYouTubeUrl(item.youtubeUrl)) {
      modalYoutubeLink.href = getYouTubeWatchUrl(item.youtubeUrl);
      modalYoutubeLink.target = "_blank";
      modalYoutubeLink.rel = "noopener noreferrer";
      modalYoutubeLink.classList.remove("is-disabled");
      modalYoutubeLink.removeAttribute("aria-disabled");
      modalYoutubeLink.tabIndex = 0;
      if (modalYoutubeLabel) {
        modalYoutubeLabel.textContent = "Watch Homage on YouTube";
      }
      modalYoutubeLink.setAttribute(
        "aria-label",
        `Watch ${item.title} homage session on YouTube (opens in a new tab)`
      );
      if (modalLinkNotice) {
        modalLinkNotice.textContent = "";
        modalLinkNotice.hidden = true;
      }
    } else {
      modalYoutubeLink.href = "#";
      modalYoutubeLink.removeAttribute("target");
      modalYoutubeLink.removeAttribute("rel");
      modalYoutubeLink.classList.add("is-disabled");
      modalYoutubeLink.setAttribute("aria-disabled", "true");
      modalYoutubeLink.tabIndex = -1;
      if (modalYoutubeLabel) {
        modalYoutubeLabel.textContent = "YouTube Link Coming Soon";
      }
      modalYoutubeLink.setAttribute(
        "aria-label",
        `YouTube link coming soon for ${item.title}`
      );
      if (modalLinkNotice) {
        modalLinkNotice.textContent =
          "YouTube link coming soon. Add a valid https:// YouTube URL in js/data.js to enable playback.";
        modalLinkNotice.hidden = false;
      }
    }

    // Render small palette swatches under the large framed artwork
    renderPaletteSwatches(resolveArtworkVisuals(item).palette);

    // Reveal the modal, reset scroll to top, and lock background page scrolling
    if (modalDialog) {
      modalDialog.scrollTop = 0;
    }
    detailModal.classList.add("is-open");
    detailModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    // Move keyboard focus to the modal close button for accessibility
    modalCloseBtn.focus();
  }

  function renderPaletteSwatches(palette) {
    const colors =
      Array.isArray(palette) && palette.length > 0 ? palette : DEFAULT_PALETTE;

    modalPalette.innerHTML = "";

    const label = document.createElement("span");
    label.className = "palette-label";
    label.textContent = "Palette";
    modalPalette.appendChild(label);

    colors.forEach((hexColor) => {
      const swatch = document.createElement("span");
      swatch.className = "palette-swatch";
      swatch.style.backgroundColor = hexColor;
      swatch.title = hexColor;
      modalPalette.appendChild(swatch);
    });
  }

  function closeModal() {
    if (!detailModal.classList.contains("is-open")) return;

    // Stop any embedded YouTube playback immediately on close
    if (isModalVideoActive && modalArtwork) {
      modalArtwork.innerHTML = "";
      modalArtwork.classList.remove("is-video-mode");
    }
    isModalVideoActive = false;
    activeModalItem = null;
    if (modalPlayerBar) {
      modalPlayerBar.hidden = true;
    }

    detailModal.classList.remove("is-open");
    detailModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    // Return keyboard focus to the card that opened the modal
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Allow switching between framed artwork and embedded YouTube player inside the modal
  if (modalPlayerToggle) {
    modalPlayerToggle.addEventListener("click", () => {
      if (!activeModalItem) return;
      setModalMediaMode(activeModalItem, !isModalVideoActive);
    });
  }

  // When opening the video directly on YouTube, stop the in-modal player so audio never doubles
  if (modalPlayerFallback) {
    modalPlayerFallback.addEventListener("click", () => {
      pauseGalleryBgmIfPlaying();
      if (activeModalItem && isModalVideoActive) {
        setModalMediaMode(activeModalItem, false);
      }
    });
  }

  // Clicking the framed artwork inside the modal also plays or opens the YouTube video
  if (modalFrame) {
    modalFrame.addEventListener("click", () => {
      if (!activeModalItem || isModalVideoActive) return;
      if (!isValidYouTubeUrl(activeModalItem.youtubeUrl)) return;

      const videoId = extractYouTubeVideoId(activeModalItem.youtubeUrl);
      if (videoId && canUseYouTubeEmbed()) {
        setModalMediaMode(activeModalItem, true);
      } else {
        openYouTubeInNewTab(activeModalItem.youtubeUrl);
      }
    });
  }

  // Pause gallery BGM if user clicks external YouTube link from the modal
  modalYoutubeLink.addEventListener("click", (event) => {
    const isDisabled = modalYoutubeLink.getAttribute("aria-disabled") === "true";
    const currentHref = modalYoutubeLink.getAttribute("href") || "";
    if (isDisabled || !isValidYouTubeUrl(currentHref)) {
      event.preventDefault();
      if (modalLinkNotice) {
        modalLinkNotice.textContent =
          "YouTube link coming soon. Add a valid https:// YouTube URL in js/data.js to enable playback.";
        modalLinkNotice.hidden = false;
      }
      return;
    }
    pauseGalleryBgmIfPlaying();
    if (activeModalItem && isModalVideoActive) {
      setModalMediaMode(activeModalItem, false);
    }
  });

  // Close modal via top-right "×" button or "Close Study" button
  modalCloseBtn.addEventListener("click", closeModal);
  modalDoneBtn.addEventListener("click", closeModal);

  // Close modal when clicking the darkened backdrop outside the dialog box
  detailModal.addEventListener("click", (event) => {
    if (event.target === detailModal) {
      closeModal();
    }
  });

  // Close modal when pressing the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && detailModal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // ------------------------------------------------------------------------
  // 8. AMBIENT BACKGROUND MUSIC CONTROL (Single dedicated HTMLAudioElement)
  // Connects to GALLERY_AUDIO_PATH (./audio/quiet%20gallery%20nocturne.m4a)
  // with Play/Pause, Mute, and subtle Volume slider; starts paused at volume 0.3.
  // ------------------------------------------------------------------------
  function setupAmbientAudioControl() {
    if (!audioToggleBtn) return;

    const DEFAULT_VOLUME = 0.3;
    const AMBIENT_TRACK_PATH =
      typeof GALLERY_AUDIO_PATH === "string" && GALLERY_AUDIO_PATH.trim()
        ? GALLERY_AUDIO_PATH.trim()
        : "./audio/quiet gallery nocturne.m4a";

    // Use the single dedicated <audio id="galleryAudio"> element (never routed through
    // Web Audio MediaElementSource nodes, preventing conflicting/duplicated streams).
    const audioPlayer = galleryAudio || new Audio(AMBIENT_TRACK_PATH);
    audioPlayer.src = AMBIENT_TRACK_PATH;
    audioPlayer.loop = true;
    audioPlayer.volume = DEFAULT_VOLUME;

    let lastNonZeroVolume = DEFAULT_VOLUME;
    let isPlayPending = false;
    let audioUnavailable = false;

    const MEDIA_ERROR_LABELS = {
      1: "MEDIA_ERR_ABORTED (playback aborted)",
      2: "MEDIA_ERR_NETWORK (network error while fetching audio)",
      3: "MEDIA_ERR_DECODE (audio decoding failed)",
      4: "MEDIA_ERR_SRC_NOT_SUPPORTED (file missing or unsupported format)"
    };

    function updateAudioUI(isPlaying) {
      if (ambientAudioPill) {
        ambientAudioPill.classList.toggle("is-on", isPlaying);
      }
      audioToggleBtn.classList.toggle("is-playing", isPlaying);
      audioToggleBtn.setAttribute("aria-pressed", String(isPlaying));
      audioToggleBtn.setAttribute(
        "aria-label",
        isPlaying
          ? "Turn gallery background music off"
          : "Turn gallery background music on"
      );

      if (audioIconPlay) audioIconPlay.hidden = isPlaying;
      if (audioIconPause) audioIconPause.hidden = !isPlaying;
      if (audioToggleLabel) {
        audioToggleLabel.textContent = isPlaying ? "BGM · Playing" : "BGM · Play";
      }
      if (audioStateBadge) {
        audioStateBadge.textContent = isPlaying ? "ON" : "OFF";
      }
    }

    function updateVolumeUI() {
      const isEffectivelyMuted = audioPlayer.muted || audioPlayer.volume === 0;
      if (audioMuteBtn) {
        audioMuteBtn.setAttribute("aria-pressed", String(isEffectivelyMuted));
        audioMuteBtn.setAttribute(
          "aria-label",
          isEffectivelyMuted ? "Unmute gallery ambient music" : "Mute gallery ambient music"
        );
        audioMuteBtn.classList.toggle("is-muted", isEffectivelyMuted);
      }
      if (audioIconVolume) audioIconVolume.hidden = isEffectivelyMuted;
      if (audioIconMuted) audioIconMuted.hidden = !isEffectivelyMuted;
      if (audioVolumeSlider) {
        audioVolumeSlider.value = isEffectivelyMuted ? "0" : String(audioPlayer.volume);
      }
    }

    function showAudioFallback(message) {
      audioUnavailable = true;
      isPlayPending = false;
      updateAudioUI(false);
      audioToggleBtn.classList.add("is-unavailable");
      if (audioStatusNote) {
        audioStatusNote.textContent = message;
        audioStatusNote.hidden = false;
      }
    }

    // Resume any external suspended AudioContext on user gesture without routing
    // our dedicated HTMLAudioElement into Web Audio nodes.
    function resumeAnySuspendedAudioContext() {
      const candidateContexts = [window.audioContext, window.galleryAudioContext];
      candidateContexts.forEach((ctx) => {
        if (ctx && typeof ctx.resume === "function" && ctx.state === "suspended") {
          ctx
            .resume()
            .then(() => {
              console.info("[Gallery Audio] Resumed suspended AudioContext.");
            })
            .catch((err) => {
              console.warn("[Gallery Audio] Could not resume AudioContext:", err);
            });
        }
      });
    }

    audioPlayer.addEventListener("loadedmetadata", () => {
      console.info(
        `[Gallery Audio] Loaded track: ${audioPlayer.currentSrc || AMBIENT_TRACK_PATH}`
      );
    });

    audioPlayer.addEventListener("error", () => {
      const errCode = audioPlayer.error ? audioPlayer.error.code : 0;
      const errDetail = MEDIA_ERROR_LABELS[errCode] || "Unknown media error";
      console.error(
        `[Gallery Audio] Failed to load "${audioPlayer.currentSrc || AMBIENT_TRACK_PATH}": ${errDetail}`
      );
      showAudioFallback("Ambience track could not be loaded (check ./audio/quiet gallery nocturne.m4a).");
    });

    audioPlayer.addEventListener("playing", () => {
      isPlayPending = false;
      audioUnavailable = false;
      audioToggleBtn.classList.remove("is-unavailable");
      if (audioStatusNote) {
        audioStatusNote.textContent = "";
        audioStatusNote.hidden = true;
      }
      updateAudioUI(true);
      console.info(
        `[Gallery Audio] Playing (volume=${audioPlayer.volume}, loop=${audioPlayer.loop}): ${audioPlayer.currentSrc || AMBIENT_TRACK_PATH}`
      );
    });

    audioPlayer.addEventListener("pause", () => {
      isPlayPending = false;
      updateAudioUI(false);
      console.info("[Gallery Audio] Paused.");
    });

    audioToggleBtn.addEventListener("click", () => {
      resumeAnySuspendedAudioContext();

      // Pause cleanly if already playing
      if (!audioPlayer.paused) {
        audioPlayer.pause();
        return;
      }

      // Guard against duplicate overlapping play() calls from rapid clicks
      if (isPlayPending) {
        return;
      }

      isPlayPending = true;
      audioPlayer.loop = true;

      if (audioUnavailable) {
        audioPlayer.load();
      }

      const playPromise = audioPlayer.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            isPlayPending = false;
          })
          .catch((error) => {
            isPlayPending = false;
            console.error(
              `[Gallery Audio] Playback failed for "${audioPlayer.currentSrc || AMBIENT_TRACK_PATH}":`,
              error
            );
            showAudioFallback("Unable to play ambient audio. Check browser permissions or audio file.");
          });
      } else {
        isPlayPending = false;
      }
    });

    // Subtle Mute / Unmute toggle
    if (audioMuteBtn) {
      audioMuteBtn.addEventListener("click", () => {
        if (audioPlayer.muted || audioPlayer.volume === 0) {
          audioPlayer.muted = false;
          audioPlayer.volume = lastNonZeroVolume > 0 ? lastNonZeroVolume : DEFAULT_VOLUME;
        } else {
          lastNonZeroVolume = audioPlayer.volume;
          audioPlayer.muted = true;
        }
        updateVolumeUI();
      });
    }

    // Subtle volume slider (0.0 – 1.0)
    if (audioVolumeSlider) {
      audioVolumeSlider.addEventListener("input", () => {
        const nextVolume = Math.min(1, Math.max(0, Number(audioVolumeSlider.value)));
        audioPlayer.volume = nextVolume;
        if (nextVolume > 0) {
          lastNonZeroVolume = nextVolume;
          audioPlayer.muted = false;
        } else {
          audioPlayer.muted = true;
        }
        updateVolumeUI();
      });
    }

    // Always start paused cleanly at gentle default volume
    updateAudioUI(false);
    updateVolumeUI();
  }

  // ------------------------------------------------------------------------
  // 9. BACKDROP BRIGHTNESS CONTROL (Dark / Balanced / Bright)
  // Lets visitors adjust the Van Gogh background artwork visibility cleanly.
  // ------------------------------------------------------------------------
  function setupBackdropBrightnessControl() {
    const STORAGE_KEY = "chakan_gallery_bg_mode";
    const ALLOWED_MODES = new Set(["dark", "balanced", "bright"]);

    function applyBackdropMode(mode, shouldPersist) {
      const safeMode = ALLOWED_MODES.has(mode) ? mode : "balanced";
      document.body.dataset.bgMode = safeMode;

      bgModeButtons.forEach((btn) => {
        const isSelected = btn.dataset.bgMode === safeMode;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      if (shouldPersist) {
        try {
          window.localStorage.setItem(STORAGE_KEY, safeMode);
        } catch {
          // Ignore storage errors in private browsing or restricted contexts
        }
      }
    }

    let initialMode = "balanced";
    try {
      const savedMode = window.localStorage.getItem(STORAGE_KEY);
      if (savedMode && ALLOWED_MODES.has(savedMode)) {
        initialMode = savedMode;
      }
    } catch {
      initialMode = "balanced";
    }

    applyBackdropMode(initialMode, false);

    if (bgBrightnessBar) {
      bgBrightnessBar.addEventListener("click", (event) => {
        const button = event.target.closest(".bg-mode-btn");
        if (!button) return;
        applyBackdropMode(button.dataset.bgMode, true);
      });
    }
  }

  // ------------------------------------------------------------------------
  // 10. CLICK LIGHT-WAVE EFFECT ON BUTTONS (Instant pointerdown burst)
  // Spawns a warm golden ripple immediately on pointerdown (plus Enter/Space
  // for keyboard users) and cleans up cleanly once the animation finishes.
  // ------------------------------------------------------------------------
  function setupButtonLightWave() {
    const TARGET_SELECTOR =
      "button, .btn-3d, .btn-youtube, .filter-btn, .bg-mode-btn, .bg-tone-btn";

    function spawnLightBurst(targetBtn, event) {
      if (!(targetBtn instanceof HTMLElement)) return;
      if (
        targetBtn.disabled ||
        targetBtn.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      const rect = targetBtn.getBoundingClientRect();
      const hasPointerCoords =
        typeof event.clientX === "number" &&
        typeof event.clientY === "number" &&
        (event.clientX > 0 || event.clientY > 0);
      const x = hasPointerCoords ? event.clientX - rect.left : rect.width / 2;
      const y = hasPointerCoords ? event.clientY - rect.top : rect.height / 2;

      const wave = document.createElement("span");
      wave.className = "click-light-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.style.setProperty("--wave-x", `${x}px`);
      wave.style.setProperty("--wave-y", `${y}px`);

      targetBtn.appendChild(wave);

      const cleanup = () => {
        if (wave.parentNode) {
          wave.remove();
        }
      };
      wave.addEventListener("animationend", cleanup, { once: true });
      window.setTimeout(cleanup, 650);
    }

    // Fire immediately on pointerdown for snappy game-like feedback
    // (delegation automatically covers dynamically rendered buttons too)
    document.addEventListener("pointerdown", (event) => {
      const targetBtn = event.target.closest(TARGET_SELECTOR);
      if (!targetBtn) return;
      spawnLightBurst(targetBtn, event);
    });

    // Also trigger centered burst when activating buttons via keyboard
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const targetBtn = event.target.closest(TARGET_SELECTOR);
      if (!targetBtn) return;
      spawnLightBurst(targetBtn, event);
    });
  }

  // ------------------------------------------------------------------------
  // 11. INITIALIZE GALLERY ON PAGE LOAD
  // ------------------------------------------------------------------------
  syncArtistFilters();
  updateFilterCounts();
  renderGallery(activeArtist);
  setupAmbientAudioControl();
  setupBackdropBrightnessControl();
  setupButtonLightWave();
});
