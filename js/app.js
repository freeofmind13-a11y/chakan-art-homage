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
  const filterButtons = Array.from(filterBar.querySelectorAll(".filter-btn"));
  const galleryStatus = document.getElementById("galleryStatus");

  // Modal elements
  const detailModal = document.getElementById("detailModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalArtwork = document.getElementById("modalArtwork");
  const modalPalette = document.getElementById("modalPalette");
  const modalArtist = document.getElementById("modalArtist");
  const modalTitle = document.getElementById("modalTitle");
  const modalMood = document.getElementById("modalMood");
  const modalNote = document.getElementById("modalNote");
  const modalYoutubeLink = document.getElementById("modalYoutubeLink");

  // ------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // ------------------------------------------------------------------------
  // Keep track of which artist filter is selected and which card opened the modal.
  let activeArtist = "All";
  let lastFocusedElement = null;

  // Fallback palette used if a newly added item omits a custom `palette` array.
  const DEFAULT_PALETTE = ["#20232b", "#4e4138", "#b38756", "#e4cca0"];

  // ------------------------------------------------------------------------
  // 3. PAINTERLY SVG ARTWORK GENERATOR
  // Creates a self-contained atmospheric canvas preview for each homage item
  // so the gallery looks complete right away without external image files.
  // ------------------------------------------------------------------------
  function createArtworkSVG(item, instancePrefix) {
    const colors =
      Array.isArray(item.palette) && item.palette.length >= 4
        ? item.palette
        : DEFAULT_PALETTE;
    const [c1, c2, c3, c4] = colors;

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

    // Composition A: Munch Study #19 — Twilight fjord, glowing horizon, sweeping shore
    if (item.artworkType === "munch-19") {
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

    // Composition B: Munch Study #20 — Pine shadows, warm moonbeam reflection, quiet window glow
    if (item.artworkType === "munch-20") {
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
    if (item.artworkType === "vangogh-night") {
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

  // ------------------------------------------------------------------------
  // 4. UPDATE FILTER BUTTON COUNTS
  // Counts how many archive entries belong to each artist and shows the number.
  // ------------------------------------------------------------------------
  function updateFilterCounts() {
    filterButtons.forEach((button) => {
      const artistName = button.dataset.artist;
      const countBadge = button.querySelector(".filter-count");
      if (!countBadge) return;

      const count =
        artistName === "All"
          ? HOMAGE_ITEMS.length
          : HOMAGE_ITEMS.filter((item) => item.artist === artistName).length;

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
        ? HOMAGE_ITEMS
        : HOMAGE_ITEMS.filter((item) => item.artist === artistFilter);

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
      card.className = "art-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Inspect ${item.title} by ${item.artist}`);

      // Top framed canvas preview
      const frameWrap = document.createElement("div");
      frameWrap.className = "card-frame-wrap";

      const canvasMat = document.createElement("div");
      canvasMat.className = "canvas-mat";

      const artStage = document.createElement("div");
      artStage.className = "card-artwork-stage";
      artStage.innerHTML = createArtworkSVG(item, "card");

      canvasMat.appendChild(artStage);
      frameWrap.appendChild(canvasMat);

      // Bottom museum placard with artist, title, mood, and note preview
      const placard = document.createElement("div");
      placard.className = "card-placard";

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
      titleEl.className = "card-title";
      titleEl.textContent = item.title;

      const moodEl = document.createElement("p");
      moodEl.className = "card-mood";
      moodEl.textContent = item.mood;

      const noteEl = document.createElement("p");
      noteEl.className = "card-note-preview";
      noteEl.textContent = item.note;

      const footerCue = document.createElement("div");
      footerCue.className = "card-footer-cue";

      const cueText = document.createElement("span");
      cueText.textContent = "Inspect Study & YouTube Link";

      const cueArrow = document.createElement("span");
      cueArrow.className = "card-arrow";
      cueArrow.setAttribute("aria-hidden", "true");
      cueArrow.textContent = "→";

      footerCue.append(cueText, cueArrow);
      placard.append(artistRow, titleEl, moodEl, noteEl, footerCue);
      card.append(frameWrap, placard);

      // Open the detail modal when clicked or activated via keyboard
      card.addEventListener("click", () => openModal(item, card));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(item, card);
        }
      });

      galleryGrid.appendChild(card);
    });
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

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveFilter(button.dataset.artist);
    });
  });

  // ------------------------------------------------------------------------
  // 7. OPEN & CLOSE THE DETAIL MODAL
  // ------------------------------------------------------------------------
  function openModal(item, triggerElement) {
    // Remember which card was focused so we can restore focus on close
    lastFocusedElement = triggerElement || document.activeElement;

    // Populate modal fields from the clicked homage item
    modalArtwork.innerHTML = createArtworkSVG(item, "modal");
    modalArtist.textContent = `${item.artist} · Archive ID: ${item.id}`;
    modalTitle.textContent = item.title;
    modalMood.textContent = item.mood;
    modalNote.textContent = item.note;
    modalYoutubeLink.href = item.youtubeUrl;
    modalYoutubeLink.setAttribute(
      "aria-label",
      `Watch ${item.title} homage session on YouTube (opens in a new tab)`
    );

    // Render small palette swatches under the large framed artwork
    renderPaletteSwatches(item.palette);

    // Reveal the modal and lock background page scrolling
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

    detailModal.classList.remove("is-open");
    detailModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    // Return keyboard focus to the card that opened the modal
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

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
  // 8. INITIALIZE GALLERY ON PAGE LOAD
  // ------------------------------------------------------------------------
  updateFilterCounts();
  renderGallery(activeArtist);
});
