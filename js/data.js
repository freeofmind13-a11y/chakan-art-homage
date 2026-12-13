/**
 * ==========================================================================
 * Chakan Relaxing · Artist Homage Archive — Archive Data
 * ==========================================================================
 *
 * Each entry supports:
 *   - id         : Unique study identifier
 *   - title      : Display title shown on the card and detail modal
 *   - artist     : Artist or tradition name (used to build filter buttons automatically)
 *   - mood       : Short atmosphere & listening mood label
 *   - youtubeUrl : Full https:// YouTube URL (or "" if pending)
 *   - note       : Short curatorial & listening note
 *   - story      : Optional Folklore & Story note shown in the detail modal
 */

const HOMAGE_ITEMS = [
  {
    id: "MUNCH-MOONLIGHT-JAZZ",
    title: "Edvard Munch's Moonlight × Midnight Jazz",
    artist: "Edvard Munch",
    mood: "Luminous moonlight, nocturnal jazz",
    youtubeUrl: "https://www.youtube.com/watch?v=ZgvBhyaz5ts",
    note: "Painterly Nordic night paired with calm midnight jazz for quiet evening listening.",
    story:
      "During quiet summers along the Oslo fjord in Åsgårdstrand, Edvard Munch painted the pale column of moonlight trembling over dark Nordic water—a recurring symbol of memory, longing, and nocturnal stillness."
  },
  {
    id: "TURNER-LIGHT",
    title: "Cinematic Ambient Turner's Light",
    artist: "J. M. W. Turner",
    mood: "Golden mist, luminous horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=TFPGywA5KQs",
    note: "Atmospheric golden light and flowing ocean mist inspired by J. M. W. Turner.",
    story:
      "Known as the 'painter of light,' J. M. W. Turner dissolved solid ships, sea spray, and sky into radiant golden vapor. Later in life, he focused less on objects themselves and more on the luminous air that surrounds them."
  },
  {
    id: "RODIN-ATELIER",
    title: "Cinematic Ambient Rodin's Atelier",
    artist: "Auguste Rodin",
    mood: "Bronze shadows, deep solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=3UzHZ88rZmc",
    note: "Sculptural bronze shadows and introspective ambient soundscapes inspired by Auguste Rodin.",
    story:
      "In his quiet Paris workshop at Hôtel Biron, Auguste Rodin studied how shifting daylight and candlelight moved over raw clay and bronze—leaving deliberate hollows so shadow itself became part of the sculpture's emotion."
  },
  {
    id: "KIMHONGDO-ORIOLES",
    title: "Kim Hong-do: Listening to Orioles on Horseback",
    artist: "Kim Hong-do",
    mood: "Peaceful Joseon ink wash, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=Zc8WfWvy9a0",
    note: "Serene Joseon ink wash painting paired with meditative haegeum and gayageum textures.",
    story:
      "In 'Masangcheongaengdo' (Listening to Orioles on Horseback), a Joseon scholar reins in his white horse beside a weeping willow to gaze up at a pair of golden orioles singing in spring. Inscribed with a poem by Kim Hong-do's close friend Yi In-mun, the painting celebrates the timeless quiet joy of pausing one's journey to hear nature's smallest song."
  },
  {
    id: "FANKUAN-MOUNTAINS",
    title: "Fan Kuan: Travelers Among Mountains and Streams",
    artist: "Fan Kuan",
    mood: "Monumental ink art, guzheng ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SnzRSu3rroo",
    note: "Towering Song dynasty mountain ink art accompanied by calm guzheng soundscapes.",
    story:
      "Painted in the Northern Song dynasty around the year 1000, Fan Kuan's masterpiece places a tiny caravan of travelers and mules at the foot of an immense granite peak veiled in mist. Fan Kuan retreated for years into the Zhongnan Mountains, declaring it was better to learn directly from nature and one's own heart than from earlier masters—an enduring Daoist meditation on humility before heaven and earth."
  },
  {
    id: "CARAVAGGIO-SHADOW",
    title: "Cinematic Ambient Caravaggio's Shadow",
    artist: "Caravaggio",
    mood: "Dramatic tenebrism, midnight solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=rDci3t8JNSg&pp=0gcJCccIAYcqIYzv",
    note: "High-contrast chiaroscuro and deep baroque shadows with slow ambient music.",
    story:
      "Working in darkened Roman rooms lit by a single high window or lantern, Caravaggio pioneered tenebrism—carving human presence out of velvety blackness so every sliver of warm light feels intimate, theatrical, and sacred."
  },
  {
    id: "COROT-MIST",
    title: "Healing Music: Corot's Morning Mist",
    artist: "Camille Corot",
    mood: "Lyrical forest, serene river",
    youtubeUrl: "https://www.youtube.com/watch?v=sTBbs_Zo4kk",
    note: "Misty morning landscapes and gentle piano harmonies inspired by Camille Corot.",
    story:
      "Camille Corot rose before dawn around Ville-d'Avray and the Forest of Fontainebleau to paint the brief hour when silver-green mist hovers over still water, capturing a gentle poetic hush that inspired generations of Impressionists."
  },
  {
    id: "KLIMT-GOLDEN-MOSAIC",
    title: "Beyond the Golden Mosaic: Entering the Luminous Klimt Dream",
    artist: "Gustav Klimt",
    mood: "Golden mosaic, luminous dream",
    youtubeUrl: "https://www.youtube.com/watch?v=rxL6OkD1kag",
    note: "Gilded ornamental glow and cinematic vocal ambience inspired by Gustav Klimt.",
    story:
      "After marveling at the shimmering Byzantine mosaics of Ravenna in 1903, Gustav Klimt began weaving real gold leaf into his Viennese canvases—merging the flat splendor of ancient sanctuary art with tender modern dreamscapes."
  },
  {
    id: "MONET-MOONLIT-REFLECTION",
    title: "Cinematic Ambient Moonlit Reflection: Monet's Luminous Symphony",
    artist: "Claude Monet",
    mood: "Luminous symphony, dreamlike lotus pond",
    youtubeUrl: "https://www.youtube.com/watch?v=Jz_a0i4_e2Q",
    note: "Shimmering water reflections and serene lotus pond ambience inspired by Claude Monet.",
    story:
      "In his later years at Giverny, Claude Monet built an entire water garden simply to watch clouds, willow branches, and floating blossoms merge on the pond's surface—painting the mirror of water until sky and earth became one tranquil breath."
  },
  {
    id: "DAVINCI-STUDIO",
    title: "Cinematic Ambient Da Vinci's Studio",
    artist: "Leonardo da Vinci",
    mood: "Golden proportions, sfumato twilight",
    youtubeUrl: "https://www.youtube.com/watch?v=tS9UdwnTbqQ",
    note: "Soft sfumato shadows and quiet Renaissance mystery inspired by Leonardo da Vinci.",
    story:
      "Leonardo described his signature 'sfumato' technique as blending light and shadow 'without lines or borders, in the manner of smoke.' In the quiet twilight of his notebooks and workshop, science, geometry, and visual poetry moved in gentle harmony."
  },
  {
    id: "MICHELANGELO-SISTINE",
    title: "Cinematic Ambient Michelangelo's Sistine",
    artist: "Michelangelo",
    mood: "Divine light, sculpted grandeur",
    youtubeUrl: "https://www.youtube.com/watch?v=9DBvGLFqYwM&pp=0gcJCccIAYcqIYzv",
    note: "Sculptural grandeur and luminous sanctuary ambience inspired by Michelangelo.",
    story:
      "Over four solitary years high on wooden scaffolding beneath the Sistine Chapel ceiling, Michelangelo painted monumental frescoes by flickering light, bringing a sculptor's sense of weight, grace, and awe to every sweeping vault."
  },
  {
    id: "RUBENS-BAROQUE",
    title: "Cinematic Ambient Rubens' Baroque Paradise",
    artist: "Peter Paul Rubens",
    mood: "Golden radiance, epic splendor",
    youtubeUrl: "https://www.youtube.com/watch?v=hlRkAi3vsso&pp=0gcJCccIAYcqIYzv",
    note: "Warm baroque radiance and expansive visual harmony inspired by Peter Paul Rubens.",
    story:
      "Painter, scholar, and diplomat in seventeenth-century Antwerp, Peter Paul Rubens filled his grand canvases with sweeping diagonal light and luminous amber glazes—celebrating vitality, abundance, and harmonious motion."
  },
  {
    id: "CEZANNE-LANDSCAPE",
    title: "Healing Music: The Geometry of Nature — Cézanne's Landscape",
    artist: "Paul Cézanne",
    mood: "Warm sun, structured nature",
    youtubeUrl: "https://www.youtube.com/watch?v=2XlPMcgcDU8&pp=0gcJCccIAYcqIYzv",
    note: "Sunlit provincial planes and calm structural balance inspired by Paul Cézanne.",
    story:
      "From his sunlit studio in Aix-en-Provence, Paul Cézanne painted Mont Sainte-Victoire dozens of times across changing seasons, distilling pines, limestone ridges, and ochre roofs into calm rhythmic planes of color and light."
  },
  {
    id: "MUNCH-GOLDEN-SUN",
    title: "Cinematic Ambient Munch's Golden Sun",
    artist: "Edvard Munch",
    mood: "Radiant dawn, prismatic light",
    youtubeUrl: "https://www.youtube.com/watch?v=qNMn58LLhQc&pp=0gcJCccIAYcqIYzv",
    note: "Radiant Nordic dawn and prismatic light inspired by Edvard Munch.",
    story:
      "Inspired by Edvard Munch's monumental 'The Sun' mural painted at coastal Kragerø for the University of Oslo Festival Hall, this study evokes the restorative moment when a brilliant morning sun rises over sea cliffs, scattering prismatic warmth across the horizon."
  },
  {
    id: "MUNCH-MOONLIGHT-SHORE",
    title: "Cinematic Ambient Munch's Moonlight",
    artist: "Edvard Munch",
    mood: "Ethereal starlit shore, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=cYCj64UZI7Q",
    note: "Ethereal starlit shore and quiet midnight serenade inspired by Edvard Munch.",
    story:
      "Along the winding pebble coastline of southern Norway, Munch painted solitary figures listening to the hush of midnight tides—where soft moonlight turns the boundary between shore and sea into a dreamlike meditation."
  },
  {
    id: "PICASSO-BLUE-ROSE",
    title: "Healing Music: The Blue & Rose Epoch — Picasso's Melancholy",
    artist: "Pablo Picasso",
    mood: "Soft twilight, emotional ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=5EKjGVVAzbk",
    note: "Poetic twilight tones and gentle introspection inspired by Pablo Picasso.",
    story:
      "Between 1901 and 1906 in Paris, young Pablo Picasso moved from the solitary indigo grief of his Blue Period toward the tender terracotta warmth of his Rose Period—an intimate passage from melancholy into quiet hope."
  },
  {
    id: "ROUSSEAU-MOONLIT-JUNGLE",
    title: "Cinematic Ambient Rousseau's Moonlit Jungle",
    artist: "Henri Rousseau",
    mood: "Emerald canopy, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=6EXZzvYceKc",
    note: "Lush moonlit foliage and serene nocturnal ambience inspired by Henri Rousseau.",
    story:
      "Henri Rousseau never left France; instead, he wandered the glasshouses of the Jardin des Plantes in Paris, sketching exotic leaves and dreaming up enchanted, moonlit jungles filled with stillness and gentle wonder."
  },
  {
    id: "DALI-SURREAL-DESERT",
    title: "Cinematic Ambient Dalí's Surreal Desert",
    artist: "Salvador Dalí",
    mood: "Melting time, sapphire horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=_WJ73R4thlU",
    note: "Dreamlike desert horizons and surreal stillness inspired by Salvador Dalí.",
    story:
      "Rooted in the stark sun-bleached cliffs and crystalline bays of Catalonia's Cap de Creus, Salvador Dalí's dreamscapes suspend the ticking of clocks in endless coastal silence where memory drifts beyond ordinary time."
  },
  {
    id: "MATISSE-WILD-GARDEN",
    title: "Cinematic Ambient Matisse's Wild Garden",
    artist: "Henri Matisse",
    mood: "Fauvist oasis, crimson sunset",
    youtubeUrl: "https://www.youtube.com/watch?v=65yqM-COPKQ",
    note: "Vibrant color harmony and warm sunset calm inspired by Henri Matisse.",
    story:
      "Henri Matisse famously wished for an art of 'balance, purity, and serenity—like a good armchair in which to rest from physical fatigue.' His sunlit Fauvist gardens sing with fearless color softened by effortless Mediterranean calm."
  },
  {
    id: "REMBRANDT-CHIAROSCURO",
    title: "Cinematic Ambient Rembrandt's Golden Chiaroscuro",
    artist: "Rembrandt",
    mood: "Sacred light, deep shadows",
    youtubeUrl: "https://www.youtube.com/watch?v=FL-1HNcVcaA",
    note: "Warm golden light emerging from deep shadows inspired by Rembrandt.",
    story:
      "In seventeenth-century Amsterdam, Rembrandt layered translucent amber and umber glazes until light appeared to glow from within the canvas itself—turning quiet rooms and solitary portraits into vessels of inner warmth."
  },
  {
    id: "VERMEER-WINDOW",
    title: "Cinematic Ambient Vermeer's Window",
    artist: "Johannes Vermeer",
    mood: "Silent light, ultramarine calm",
    youtubeUrl: "https://www.youtube.com/watch?v=MnXLH2UogZ0&pp=0gcJCccIAYcqIYzv",
    note: "Quiet window light and serene blue tones inspired by Johannes Vermeer.",
    story:
      "Painting slowly in Delft with precious lapis-lazuli ultramarine and pearl-gray daylight streaming through a left-hand leaded window, Johannes Vermeer elevated ordinary moments—reading a letter, pouring milk—into timeless sanctuary stillness."
  },
  {
    id: "SHINYUNBOK-MOON",
    title: "Shin Yun-bok: Lovers Under the Moon",
    artist: "Shin Yun-bok",
    mood: "Joseon night romance, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=1gmxfY1CCB8",
    note: "Moonlit Joseon night scene paired with soulful haegeum ambience.",
    story:
      "In 'Wolha Jeongin' (Lovers Under the Moon), late-Joseon master Shin Yun-bok (Hyewon) captures a quiet midnight rendezvous beside a shadowy stone wall beneath a low crescent moon. The poetic inscription beside them whispers: 'The moon tilts low and the night grows deep—two hearts know what only two hearts know,' preserving a fleeting moment of tenderness in old Hanyang."
  },
  {
    id: "IRWOROBONGDO-THRONE",
    title: "The Throne of Joseon Kings: Irworobongdo",
    artist: "Joseon Royal Court",
    mood: "Five sacred peaks, royal ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=8IaDObjZD4s&pp=0gcJCccIAYcqIYzv",
    note: "Sun, moon, and five peaks motif paired with stately royal court ambience.",
    story:
      "'Irworobongdo' (Painting of the Sun, Moon, and Five Peaks) stood as a folding screen directly behind every Joseon monarch's throne—and tradition held the artwork was only truly complete when the king sat before it. The crimson sun and luminous moon represent cosmic yin-yang balance, while the five sacred mountains, twin waterfalls, and red pines invoke heaven's enduring blessing for peace across the land."
  },
  {
    id: "JEONGSEON-INWANG",
    title: "Jeong Seon: Inwang Mountain After Rain",
    artist: "Jeong Seon",
    mood: "Rain-washed granite, geomungo ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=XaspU1pYalg",
    note: "Misty post-rain ridges of Inwangsan paired with deep geomungo resonance.",
    story:
      "Painted in 1751 when 'true-view' landscape master Jeong Seon (Gyeomjae) was seventy-five years old, 'Inwang Jesaekdo' depicts Seoul's Mount Inwang right after a heavy summer rain as white mist lifts from rain-darkened granite. According to Korean art lore, he brushed the scene while praying for the recovery of his lifelong friend, the poet Yi Byeong-yeon—turning familiar Korean stone and cloud into a quiet monument of devotion."
  },
  {
    id: "ANGYEON-PEACH-BLOSSOM",
    title: "An Gyeon: Dream Journey to the Peach Blossom Land",
    artist: "An Gyeon",
    mood: "Dreamy valley, fine art ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SSAYkfRGa7s",
    note: "Poetic ideal landscape inspired by An Gyeon's Mongyu Dowondo.",
    story:
      "In 1447, Prince Anpyeong dreamed of wandering with a scholar friend through a mist-shrouded valley of blooming peach trees inspired by the classic fable of Peach Blossom Spring. Upon waking, he recounted the vision to royal painter An Gyeon, who completed 'Mongyu Dowondo' in just three days—unfolding uniquely from left to right as the viewer leaves steep mortal cliffs behind to enter a luminous, timeless paradise."
  },
  {
    id: "VANGOGH-STARRY-NOCTURNE",
    title: "Cinematic Ambient Starry Nocturne",
    artist: "Vincent van Gogh",
    mood: "Impasto skies, starlit rivers",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_VANGOGH_59_ID",
    note: "Swirling impasto night sky and tranquil river reflections inspired by Vincent van Gogh.",
    story:
      "Writing to his brother Theo from southern France, Vincent van Gogh remarked that 'the night is more alive and more richly colored than the day.' Beneath the stars of Arles and Saint-Rémy, he turned trembling starlight and quiet river reflections into comforting luminous currents."
  }
];
