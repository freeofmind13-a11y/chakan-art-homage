/**
 * ==========================================================================
 * Chakan Relaxing · Artist Homage Archive — Archive Data
 * ==========================================================================
 *
 * HOW TO UPDATE OR ADD YOUTUBE HOMAGE LINKS:
 * 1. Replace the `youtubeUrl` value in any item below with your YouTube URL
 *    (for example: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" or "https://youtu.be/...").
 * 2. Update `note` with a short English reflection note, or leave it as "" (empty).
 * 3. To add a new study, copy one object, paste it after a comma, and give it a unique `id`.
 *    Artist filter counts (and any new artist buttons) update automatically from this array.
 */

const HOMAGE_ITEMS = [
  {
    id: "munch-19",
    title: "Dusk Along the Fjord · Munch Study #19",
    artist: "Edvard Munch",
    mood: "Twilight, quiet solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_YOUTUBE_LINK_1", // Paste YouTube link #1 here
    note: "Soft twilight hues over still Nordic water for quiet evening reflection.", // Optional one-line note, or leave ""
    palette: ["#242b44", "#5c3b4c", "#c87455", "#e8c48d"],
    artworkType: "munch-19"
  },
  {
    id: "munch-20",
    title: "Amber Window & Moonlight · Munch Study #20",
    artist: "Edvard Munch",
    mood: "Warm glow, contemplative night",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_YOUTUBE_LINK_2", // Paste YouTube link #2 here
    note: "Warm amber lamplight and moonlit stillness for calm late-night focus.", // Optional one-line note, or leave ""
    palette: ["#182428", "#2d4547", "#b8894c", "#efd39c"],
    artworkType: "munch-20"
  },
  {
    id: "vangogh-01",
    title: "Nocturne Over Cypresses · Van Gogh Study #01",
    artist: "Vincent van Gogh",
    mood: "Starlit motion, deep calm",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_YOUTUBE_LINK_3", // Paste YouTube link #3 here
    note: "Gentle swirling starlight above quiet cypress silhouettes for slow unwinding.", // Optional one-line note, or leave ""
    palette: ["#152445", "#2c4e82", "#7ca1bd", "#ebd07a"],
    artworkType: "vangogh-night"
  }

  /*
   * COPY-PASTE TEMPLATE FOR FUTURE STUDIES (uncomment and fill in):
   *
   * ,{
   *   id: "klimt-01",
   *   title: "Gilded Meadow · Klimt Study #01",
   *   artist: "Gustav Klimt",
   *   mood: "Luminous warmth, ornamental stillness",
   *   youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
   *   note: "Golden leaf accents and soft garden tones for unhurried calm.",
   *   palette: ["#262118", "#6d5830", "#c9a452", "#ead79a"],
   *   artworkType: "abstract"
   * }
   */
];
