/**
 * ==========================================================================
 * Chakan Relaxing · Artist Homage Archive — Archive Data
 * ==========================================================================
 *
 * HOW TO ADD A NEW HOMAGE ITEM:
 * 1. Copy one of the objects inside `HOMAGE_ITEMS` below.
 * 2. Paste it at the end of the array (remember to put a comma after the previous item).
 * 3. Update the required fields:
 *    - id         : A short, unique identifier (e.g., "klimt-01")
 *    - title      : The display title shown on the gallery card and modal
 *    - artist     : Must match one of the filter button names in index.html
 *                   (e.g., "Edvard Munch", "Vincent van Gogh", "Gustav Klimt", "Claude Monet")
 *    - mood       : Short phrase describing the atmosphere or listening mood
 *    - youtubeUrl : Link to the corresponding YouTube homage video
 *    - note       : Longer curatorial note about the artist inspiration and mood
 *
 * OPTIONAL VISUAL FIELDS (used to paint the framed canvas preview):
 *    - palette     : Array of 4 hex colors used in the artwork and modal swatches
 *    - artworkType : "munch-19", "munch-20", "vangogh-night", or "abstract"
 */

const HOMAGE_ITEMS = [
  {
    id: "munch-19",
    title: "Dusk Along the Fjord · Munch Study #19",
    artist: "Edvard Munch",
    mood: "Melancholic Twilight · Deep Horizon Calm",
    youtubeUrl: "https://www.youtube.com/watch?v=chakan-munch-19",
    note:
      "Inspired by Edvard Munch's Nordic shoreline nocturnes, Study #19 balances warm burnt-ochre twilight clouds against still indigo water. Long, sweeping brushwork softens emotional tension into a quiet evening breath—ideal for slow reflection after sunset.",
    palette: ["#242b44", "#5c3b4c", "#c87455", "#e8c48d"],
    artworkType: "munch-19"
  },
  {
    id: "munch-20",
    title: "Amber Window & Moonlight · Munch Study #20",
    artist: "Edvard Munch",
    mood: "Warm Solitude · Quiet Late-Night Stillness",
    youtubeUrl: "https://www.youtube.com/watch?v=chakan-munch-20",
    note:
      "Drawing from Munch's intimate interior and moonlit reflection studies, Study #20 pairs muted pine-shadow walls with a single column of golden light across dark water. Designed for unhurried late-night focus, gentle acoustic warmth, and restorative stillness.",
    palette: ["#182428", "#2d4547", "#b8894c", "#efd39c"],
    artworkType: "munch-20"
  },
  {
    id: "vangogh-01",
    title: "Nocturne Over Cypresses · Van Gogh Study #01",
    artist: "Vincent van Gogh",
    mood: "Dreaming Night · Gentle Swirling Serenity",
    youtubeUrl: "https://www.youtube.com/watch?v=chakan-vangogh-01",
    note:
      "An ambient homage to Vincent van Gogh's rhythmic night skies. Layered cobalt currents and soft lemon-gold star halos drift above dark cypress silhouettes, translating kinetic brushstrokes into a soothing, meditative visual cadence.",
    palette: ["#152445", "#2c4e82", "#7ca1bd", "#ebd07a"],
    artworkType: "vangogh-night"
  }

  /*
   * EXAMPLE TEMPLATE — Uncomment and customize to add another artist study:
   *
   * ,{
   *   id: "klimt-01",
   *   title: "Gilded Meadow · Klimt Study #01",
   *   artist: "Gustav Klimt",
   *   mood: "Luminous Warmth · Ornamental Stillness",
   *   youtubeUrl: "https://www.youtube.com/watch?v=your-video-id",
   *   note:
   *     "Inspired by Gustav Klimt's golden mosaic surfaces and serene garden studies.",
   *   palette: ["#262118", "#6d5830", "#c9a452", "#ead79a"],
   *   artworkType: "abstract"
   * }
   */
];
