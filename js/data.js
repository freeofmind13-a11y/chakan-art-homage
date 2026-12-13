/**
 * ==========================================================================
 * Chakan Relaxing · Artist Homage Archive — Archive Data
 * ==========================================================================
 */

const HOMAGE_ITEMS = [
  {
    id: "MUNCH-MOONLIGHT-JAZZ",
    title: "Edvard Munch's Moonlight × Midnight Jazz",
    artist: "Edvard Munch",
    mood: "Luminous moonlight, nocturnal jazz",
    youtubeUrl: "https://www.youtube.com/watch?v=ZgvBhyaz5ts",
    note: "Painterly Nordic night paired with calm midnight jazz for quiet evening listening."
  },
  {
    id: "TURNER-LIGHT",
    title: "Cinematic Ambient Turner's Light",
    artist: "J. M. W. Turner",
    mood: "Golden mist, luminous horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=TFPGywA5KQs",
    note: "Atmospheric golden light and flowing ocean mist inspired by J. M. W. Turner."
  },
  {
    id: "RODIN-ATELIER",
    title: "Cinematic Ambient Rodin's Atelier",
    artist: "Auguste Rodin",
    mood: "Bronze shadows, deep solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=3UzHZ88rZmc",
    note: "Sculptural bronze shadows and introspective ambient soundscapes inspired by Auguste Rodin."
  },
  {
    id: "KIMHONGDO-ORIOLES",
    title: "Kim Hong-do: Listening to Orioles on Horseback",
    artist: "Kim Hong-do",
    mood: "Peaceful Joseon ink wash, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=Zc8WfWvy9a0",
    note: "Serene Joseon ink wash painting paired with meditative haegeum and gayageum textures."
  },
  {
    id: "FANKUAN-MOUNTAINS",
    title: "Fan Kuan: Travelers Among Mountains and Streams",
    artist: "Fan Kuan",
    mood: "Monumental ink art, guzheng ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SnzRSu3rroo",
    note: "Towering Song dynasty mountain ink art accompanied by calm guzheng soundscapes."
  },
  {
    id: "CARAVAGGIO-SHADOW",
    title: "Cinematic Ambient Caravaggio's Shadow",
    artist: "Caravaggio",
    mood: "Dramatic tenebrism, midnight solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=rDci3t8JNSg&pp=0gcJCccIAYcqIYzv",
    note: "High-contrast chiaroscuro and deep baroque shadows with slow ambient music."
  },
  {
    id: "COROT-MIST",
    title: "Healing Music: Corot's Morning Mist",
    artist: "Camille Corot",
    mood: "Lyrical forest, serene river",
    youtubeUrl: "https://www.youtube.com/watch?v=sTBbs_Zo4kk",
    note: "Misty morning landscapes and gentle piano harmonies inspired by Camille Corot."
  },
  {
    id: "KLIMT-GOLDEN-MOSAIC",
    title: "Beyond the Golden Mosaic: Entering the Luminous Klimt Dream",
    artist: "Gustav Klimt",
    mood: "Golden mosaic, luminous dream",
    youtubeUrl: "https://www.youtube.com/watch?v=rxL6OkD1kag",
    note: "Gilded ornamental glow and cinematic vocal ambience inspired by Gustav Klimt."
  },
  {
    id: "MONET-MOONLIT-REFLECTION",
    title: "Cinematic Ambient Moonlit Reflection: Monet's Luminous Symphony",
    artist: "Claude Monet",
    mood: "Luminous symphony, dreamlike lotus pond",
    youtubeUrl: "https://www.youtube.com/watch?v=Jz_a0i4_e2Q",
    note: "Shimmering water reflections and serene lotus pond ambience inspired by Claude Monet."
  },
  {
    id: "DAVINCI-STUDIO",
    title: "Cinematic Ambient Da Vinci's Studio",
    artist: "Leonardo da Vinci",
    mood: "Golden proportions, sfumato twilight",
    youtubeUrl: "https://www.youtube.com/watch?v=tS9UdwnTbqQ",
    note: "Soft sfumato shadows and quiet Renaissance mystery inspired by Leonardo da Vinci."
  },
  {
    id: "MICHELANGELO-SISTINE",
    title: "Cinematic Ambient Michelangelo's Sistine",
    artist: "Michelangelo",
    mood: "Divine light, sculpted grandeur",
    youtubeUrl: "https://www.youtube.com/watch?v=9DBvGLFqYwM&pp=0gcJCccIAYcqIYzv",
    note: "Sculptural grandeur and luminous sanctuary ambience inspired by Michelangelo."
  },
  {
    id: "RUBENS-BAROQUE",
    title: "Cinematic Ambient Rubens' Baroque Paradise",
    artist: "Peter Paul Rubens",
    mood: "Golden radiance, epic splendor",
    youtubeUrl: "https://www.youtube.com/watch?v=hlRkAi3vsso&pp=0gcJCccIAYcqIYzv",
    note: "Warm baroque radiance and expansive visual harmony inspired by Peter Paul Rubens."
  },
  {
    id: "CEZANNE-LANDSCAPE",
    title: "Healing Music: The Geometry of Nature — Cézanne's Landscape",
    artist: "Paul Cézanne",
    mood: "Warm sun, structured nature",
    youtubeUrl: "https://www.youtube.com/watch?v=2XlPMcgcDU8&pp=0gcJCccIAYcqIYzv",
    note: "Sunlit provincial planes and calm structural balance inspired by Paul Cézanne."
  },
  {
    id: "MUNCH-GOLDEN-SUN",
    title: "Cinematic Ambient Munch's Golden Sun",
    artist: "Edvard Munch",
    mood: "Radiant dawn, prismatic light",
    youtubeUrl: "https://www.youtube.com/watch?v=qNMn58LLhQc&pp=0gcJCccIAYcqIYzv",
    note: "Radiant Nordic dawn and prismatic light inspired by Edvard Munch."
  },
  {
    id: "MUNCH-MOONLIGHT-SHORE",
    title: "Cinematic Ambient Munch's Moonlight",
    artist: "Edvard Munch",
    mood: "Ethereal starlit shore, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=cYCj64UZI7Q",
    note: "Ethereal starlit shore and quiet midnight serenade inspired by Edvard Munch."
  },
  {
    id: "PICASSO-BLUE-ROSE",
    title: "Healing Music: The Blue & Rose Epoch — Picasso's Melancholy",
    artist: "Pablo Picasso",
    mood: "Soft twilight, emotional ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=5EKjGVVAzbk",
    note: "Poetic twilight tones and gentle introspection inspired by Pablo Picasso."
  },
  {
    id: "ROUSSEAU-MOONLIT-JUNGLE",
    title: "Cinematic Ambient Rousseau's Moonlit Jungle",
    artist: "Henri Rousseau",
    mood: "Emerald canopy, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=6EXZzvYceKc",
    note: "Lush moonlit foliage and serene nocturnal ambience inspired by Henri Rousseau."
  },
  {
    id: "DALI-SURREAL-DESERT",
    title: "Cinematic Ambient Dalí's Surreal Desert",
    artist: "Salvador Dalí",
    mood: "Melting time, sapphire horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=_WJ73R4thlU",
    note: "Dreamlike desert horizons and surreal stillness inspired by Salvador Dalí."
  },
  {
    id: "MATISSE-WILD-GARDEN",
    title: "Cinematic Ambient Matisse's Wild Garden",
    artist: "Henri Matisse",
    mood: "Fauvist oasis, crimson sunset",
    youtubeUrl: "https://www.youtube.com/watch?v=65yqM-COPKQ",
    note: "Vibrant color harmony and warm sunset calm inspired by Henri Matisse."
  },
  {
    id: "REMBRANDT-CHIAROSCURO",
    title: "Cinematic Ambient Rembrandt's Golden Chiaroscuro",
    artist: "Rembrandt",
    mood: "Sacred light, deep shadows",
    youtubeUrl: "https://www.youtube.com/watch?v=FL-1HNcVcaA",
    note: "Warm golden light emerging from deep shadows inspired by Rembrandt."
  },
  {
    id: "VERMEER-WINDOW",
    title: "Cinematic Ambient Vermeer's Window",
    artist: "Johannes Vermeer",
    mood: "Silent light, ultramarine calm",
    youtubeUrl: "https://www.youtube.com/watch?v=MnXLH2UogZ0&pp=0gcJCccIAYcqIYzv",
    note: "Quiet window light and serene blue tones inspired by Johannes Vermeer."
  },
  {
    id: "SHINYUNBOK-MOON",
    title: "Shin Yun-bok: Lovers Under the Moon",
    artist: "Shin Yun-bok",
    mood: "Joseon night romance, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=1gmxfY1CCB8",
    note: "Moonlit Joseon night scene paired with soulful haegeum ambience."
  },
  {
    id: "IRWOROBONGDO-THRONE",
    title: "The Throne of Joseon Kings: Irworobongdo",
    artist: "Joseon Royal Court",
    mood: "Five sacred peaks, royal ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=8IaDObjZD4s&pp=0gcJCccIAYcqIYzv",
    note: "Sun, moon, and five peaks motif paired with stately royal court ambience."
  },
  {
    id: "JEONGSEON-INWANG",
    title: "Jeong Seon: Inwang Mountain After Rain",
    artist: "Jeong Seon",
    mood: "Rain-washed granite, geomungo ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=XaspU1pYalg",
    note: "Misty post-rain ridges of Inwangsan paired with deep geomungo resonance."
  },
  {
    id: "ANGYEON-PEACH-BLOSSOM",
    title: "An Gyeon: Dream Journey to the Peach Blossom Land",
    artist: "An Gyeon",
    mood: "Dreamy valley, fine art ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SSAYkfRGa7s",
    note: "Poetic ideal landscape inspired by An Gyeon's Mongyu Dowondo."
  },
{
    id: "MUNCH-MOONLIGHT-JAZZ",
    title: "Edvard Munch's Moonlight × Midnight Jazz",
    artist: "Edvard Munch",
    mood: "Luminous moonlight, nocturnal jazz",
    youtubeUrl: "https://www.youtube.com/watch?v=ZgvBhyaz5ts",
    note: "Painterly Nordic night paired with calm midnight jazz for quiet evening listening."
  },
  {
    id: "MUNCH-GOLDEN-SUN",
    title: "Cinematic Ambient Munch's Golden Sun",
    artist: "Edvard Munch",
    mood: "Radiant dawn, prismatic light",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_MUNCH_47_ID",
    note: "Radiant Nordic dawn and prismatic light inspired by Edvard Munch."
  },
  {
    id: "MUNCH-MOONLIGHT-SHORE",
    title: "Cinematic Ambient Munch's Moonlight",
    artist: "Edvard Munch",
    mood: "Ethereal starlit shore, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_MUNCH_54_ID",
    note: "Ethereal starlit shore and quiet midnight serenade inspired by Edvard Munch."
  },
{
    id: "VANGOGH-STARRY-NOCTURNE",
    title: "Cinematic Ambient Starry Nocturne",
    artist: "Vincent van Gogh",
    mood: "Impasto skies, starlit rivers",
    youtubeUrl: "https://www.youtube.com/watch?v=REPLACE_WITH_VANGOGH_59_ID",
    note: "Swirling impasto night sky and tranquil river reflections inspired by Vincent van Gogh."
  }
];
