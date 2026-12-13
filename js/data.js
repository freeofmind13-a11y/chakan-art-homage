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
 *   - growth     : Optional Artist's Birth & Growth biography shown in the detail modal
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
      "During quiet summers along the Oslo fjord in Åsgårdstrand, Edvard Munch painted the pale column of moonlight trembling over dark Nordic water—a recurring symbol of memory, longing, and nocturnal stillness.",
    growth:
      "Born in 1863 in Ådalsbruk, Norway, and raised in Christiania (Oslo) amid early family losses, Edvard Munch left engineering studies to train at the Royal School of Art and Design under Christian Krohg before maturing in Paris and Berlin into a pioneer of Symbolist and Expressionist atmosphere."
  },
  {
    id: "TURNER-LIGHT",
    title: "Cinematic Ambient Turner's Light",
    artist: "J. M. W. Turner",
    mood: "Golden mist, luminous horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=TFPGywA5KQs",
    note: "Atmospheric golden light and flowing ocean mist inspired by J. M. W. Turner.",
    story:
      "Known as the 'painter of light,' J. M. W. Turner dissolved solid ships, sea spray, and sky into radiant golden vapor. Later in life, he focused less on objects themselves and more on the luminous air that surrounds them.",
    growth:
      "Born in 1775 in Covent Garden, London, to a barber who proudly displayed his son's drawings in his shop window, Turner entered the Royal Academy Schools at fourteen and traveled across Britain, the Alps, and Venice—transforming topographical watercolor into pure luminous atmosphere."
  },
  {
    id: "RODIN-ATELIER",
    title: "Cinematic Ambient Rodin's Atelier",
    artist: "Auguste Rodin",
    mood: "Bronze shadows, deep solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=3UzHZ88rZmc",
    note: "Sculptural bronze shadows and introspective ambient soundscapes inspired by Auguste Rodin.",
    story:
      "In his quiet Paris workshop at Hôtel Biron, Auguste Rodin studied how shifting daylight and candlelight moved over raw clay and bronze—leaving deliberate hollows so shadow itself became part of the sculpture's emotion.",
    growth:
      "Born in 1840 in Paris and rejected three times by the École des Beaux-Arts, Auguste Rodin honed his craft for years as a decorative artisan before an 1875 journey to Italy awakened his reverence for Michelangelo and sparked the expressive freedom of modern sculpture."
  },
  {
    id: "KIMHONGDO-ORIOLES",
    title: "Kim Hong-do: Listening to Orioles on Horseback",
    artist: "Kim Hong-do",
    mood: "Peaceful Joseon ink wash, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=Zc8WfWvy9a0",
    note: "Serene Joseon ink wash painting paired with meditative haegeum and gayageum textures.",
    story:
      "In 'Masangcheongaengdo' (Listening to Orioles on Horseback), a Joseon scholar reins in his white horse beside a weeping willow to gaze up at a pair of golden orioles singing in spring. Inscribed with a poem by Kim Hong-do's close friend Yi In-mun, the painting celebrates the timeless quiet joy of pausing one's journey to hear nature's smallest song.",
    growth:
      "Born in 1745 in Joseon and nurtured early in Ansan by literati mentor Kang Se-hwang, Kim Hong-do (Danwon) entered the royal Bureau of Painting (Dohwaseo) in his early twenties, rising to become King Jeongjo's favored court artist while mastering poetic landscapes and warm scenes of everyday Korean life."
  },
  {
    id: "FANKUAN-MOUNTAINS",
    title: "Fan Kuan: Travelers Among Mountains and Streams",
    artist: "Fan Kuan",
    mood: "Monumental ink art, guzheng ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SnzRSu3rroo",
    note: "Towering Song dynasty mountain ink art accompanied by calm guzheng soundscapes.",
    story:
      "Painted in the Northern Song dynasty around the year 1000, Fan Kuan's masterpiece places a tiny caravan of travelers and mules at the foot of an immense granite peak veiled in mist. Fan Kuan retreated for years into the Zhongnan Mountains, declaring it was better to learn directly from nature and one's own heart than from earlier masters—an enduring Daoist meditation on humility before heaven and earth.",
    growth:
      "Born around 960 in Huayuan, Shaanxi, during the Northern Song dynasty, Fan Kuan first studied the ink styles of Li Cheng and Jing Hao before retreating into the rugged Zhongnan and Taihua mountains, where years of solitary observation led him to pioneer dense 'raindrop' texture strokes."
  },
  {
    id: "CARAVAGGIO-SHADOW",
    title: "Cinematic Ambient Caravaggio's Shadow",
    artist: "Caravaggio",
    mood: "Dramatic tenebrism, midnight solitude",
    youtubeUrl: "https://www.youtube.com/watch?v=rDci3t8JNSg&pp=0gcJCccIAYcqIYzv",
    note: "High-contrast chiaroscuro and deep baroque shadows with slow ambient music.",
    story:
      "Working in darkened Roman rooms lit by a single high window or lantern, Caravaggio pioneered tenebrism—carving human presence out of velvety blackness so every sliver of warm light feels intimate, theatrical, and sacred.",
    growth:
      "Born in 1571 in Milan and raised in the Lombardy town of Caravaggio after losing family members to plague, Michelangelo Merisi apprenticed at thirteen under Simone Peterzano before arriving in Rome, where painting directly from life under fierce directional light reshaped Baroque art."
  },
  {
    id: "COROT-MIST",
    title: "Healing Music: Corot's Morning Mist",
    artist: "Camille Corot",
    mood: "Lyrical forest, serene river",
    youtubeUrl: "https://www.youtube.com/watch?v=sTBbs_Zo4kk",
    note: "Misty morning landscapes and gentle piano harmonies inspired by Camille Corot.",
    story:
      "Camille Corot rose before dawn around Ville-d'Avray and the Forest of Fontainebleau to paint the brief hour when silver-green mist hovers over still water, capturing a gentle poetic hush that inspired generations of Impressionists.",
    growth:
      "Born in 1796 in Paris, Camille Corot worked reluctantly in his family's drapery business until age twenty-six, when a modest allowance finally freed him to study classical landscape painting and sketch outdoors across Italy and Barbizon—bridging Neoclassicism and Impressionism."
  },
  {
    id: "KLIMT-GOLDEN-MOSAIC",
    title: "Beyond the Golden Mosaic: Entering the Luminous Klimt Dream",
    artist: "Gustav Klimt",
    mood: "Golden mosaic, luminous dream",
    youtubeUrl: "https://www.youtube.com/watch?v=rxL6OkD1kag",
    note: "Gilded ornamental glow and cinematic vocal ambience inspired by Gustav Klimt.",
    story:
      "After marveling at the shimmering Byzantine mosaics of Ravenna in 1903, Gustav Klimt began weaving real gold leaf into his Viennese canvases—merging the flat splendor of ancient sanctuary art with tender modern dreamscapes.",
    growth:
      "Born in 1862 in Baumgarten near Vienna to a gold engraver, Gustav Klimt entered the Vienna School of Arts and Crafts at fourteen, earning early success with grand architectural murals before co-founding the Vienna Secession in 1897 and forging his iconic Golden Phase."
  },
  {
    id: "MONET-MOONLIT-REFLECTION",
    title: "Cinematic Ambient Moonlit Reflection: Monet's Luminous Symphony",
    artist: "Claude Monet",
    mood: "Luminous symphony, dreamlike lotus pond",
    youtubeUrl: "https://www.youtube.com/watch?v=Jz_a0i4_e2Q",
    note: "Shimmering water reflections and serene lotus pond ambience inspired by Claude Monet.",
    story:
      "In his later years at Giverny, Claude Monet built an entire water garden simply to watch clouds, willow branches, and floating blossoms merge on the pond's surface—painting the mirror of water until sky and earth became one tranquil breath.",
    growth:
      "Born in 1840 in Paris and raised in the Normandy port of Le Havre, Claude Monet began by sketching charcoal caricatures before mentor Eugène Boudin introduced him to open-air coastal painting—launching a lifelong devotion to shifting light from Paris to Giverny."
  },
  {
    id: "DAVINCI-STUDIO",
    title: "Cinematic Ambient Da Vinci's Studio",
    artist: "Leonardo da Vinci",
    mood: "Golden proportions, sfumato twilight",
    youtubeUrl: "https://www.youtube.com/watch?v=tS9UdwnTbqQ",
    note: "Soft sfumato shadows and quiet Renaissance mystery inspired by Leonardo da Vinci.",
    story:
      "Leonardo described his signature 'sfumato' technique as blending light and shadow 'without lines or borders, in the manner of smoke.' In the quiet twilight of his notebooks and workshop, science, geometry, and visual poetry moved in gentle harmony.",
    growth:
      "Born in 1452 in the Tuscan hill town of Vinci, Leonardo spent his boyhood observing streams, birds, and hills before apprenticing around age fourteen in Andrea del Verrocchio's Florentine workshop, where painting, mechanics, and anatomy grew together into Renaissance mastery."
  },
  {
    id: "MICHELANGELO-SISTINE",
    title: "Cinematic Ambient Michelangelo's Sistine",
    artist: "Michelangelo",
    mood: "Divine light, sculpted grandeur",
    youtubeUrl: "https://www.youtube.com/watch?v=9DBvGLFqYwM&pp=0gcJCccIAYcqIYzv",
    note: "Sculptural grandeur and luminous sanctuary ambience inspired by Michelangelo.",
    story:
      "Over four solitary years high on wooden scaffolding beneath the Sistine Chapel ceiling, Michelangelo painted monumental frescoes by flickering light, bringing a sculptor's sense of weight, grace, and awe to every sweeping vault.",
    growth:
      "Born in 1475 in Caprese, Tuscany, and raised near the stonecutters' quarries of Settignano, Michelangelo trained in Domenico Ghirlandaio's workshop and studied antique sculpture in Lorenzo de' Medici's Florentine garden—shaping a lifelong command of marble, fresco, and architecture."
  },
  {
    id: "RUBENS-BAROQUE",
    title: "Cinematic Ambient Rubens' Baroque Paradise",
    artist: "Peter Paul Rubens",
    mood: "Golden radiance, epic splendor",
    youtubeUrl: "https://www.youtube.com/watch?v=hlRkAi3vsso&pp=0gcJCccIAYcqIYzv",
    note: "Warm baroque radiance and expansive visual harmony inspired by Peter Paul Rubens.",
    story:
      "Painter, scholar, and diplomat in seventeenth-century Antwerp, Peter Paul Rubens filled his grand canvases with sweeping diagonal light and luminous amber glazes—celebrating vitality, abundance, and harmonious motion.",
    growth:
      "Born in 1577 in Siegen and raised in Antwerp with a classical humanist education, Peter Paul Rubens trained under Otto van Veen and spent eight formative years studying Venetian color and antique sculpture in Italy before leading Northern Europe's most celebrated Baroque workshop."
  },
  {
    id: "CEZANNE-LANDSCAPE",
    title: "Healing Music: The Geometry of Nature — Cézanne's Landscape",
    artist: "Paul Cézanne",
    mood: "Warm sun, structured nature",
    youtubeUrl: "https://www.youtube.com/watch?v=2XlPMcgcDU8&pp=0gcJCccIAYcqIYzv",
    note: "Sunlit provincial planes and calm structural balance inspired by Paul Cézanne.",
    story:
      "From his sunlit studio in Aix-en-Provence, Paul Cézanne painted Mont Sainte-Victoire dozens of times across changing seasons, distilling pines, limestone ridges, and ochre roofs into calm rhythmic planes of color and light.",
    growth:
      "Born in 1839 in Aix-en-Provence, Paul Cézanne studied law at his banker father's urging before moving to Paris, learning open-air brushwork beside Camille Pissarro and returning to Provence to construct nature from enduring geometric planes of color."
  },
  {
    id: "MUNCH-GOLDEN-SUN",
    title: "Cinematic Ambient Munch's Golden Sun",
    artist: "Edvard Munch",
    mood: "Radiant dawn, prismatic light",
    youtubeUrl: "https://www.youtube.com/watch?v=qNMn58LLhQc&pp=0gcJCccIAYcqIYzv",
    note: "Radiant Nordic dawn and prismatic light inspired by Edvard Munch.",
    story:
      "Inspired by Edvard Munch's monumental 'The Sun' mural painted at coastal Kragerø for the University of Oslo Festival Hall, this study evokes the restorative moment when a brilliant morning sun rises over sea cliffs, scattering prismatic warmth across the horizon.",
    growth:
      "Born in 1863 in Norway and shaped by an intensely introspective youth in Oslo and bohemian circles in Paris and Berlin, Munch moved in his later years to sunlit coastal Kragerø and Ekely—where his art opened toward luminous renewal and radiant Nordic nature."
  },
  {
    id: "MUNCH-MOONLIGHT-SHORE",
    title: "Cinematic Ambient Munch's Moonlight",
    artist: "Edvard Munch",
    mood: "Ethereal starlit shore, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=cYCj64UZI7Q",
    note: "Ethereal starlit shore and quiet midnight serenade inspired by Edvard Munch.",
    story:
      "Along the winding pebble coastline of southern Norway, Munch painted solitary figures listening to the hush of midnight tides—where soft moonlight turns the boundary between shore and sea into a dreamlike meditation.",
    growth:
      "Born in 1863 in Løten, Norway, Edvard Munch trained at Oslo's Royal School of Art and Design before discovering Post-Impressionism in France, returning repeatedly to the quiet shores of Åsgårdstrand to translate inner emotion into simplified, poetic coastal color."
  },
  {
    id: "PICASSO-BLUE-ROSE",
    title: "Healing Music: The Blue & Rose Epoch — Picasso's Melancholy",
    artist: "Pablo Picasso",
    mood: "Soft twilight, emotional ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=5EKjGVVAzbk",
    note: "Poetic twilight tones and gentle introspection inspired by Pablo Picasso.",
    story:
      "Between 1901 and 1906 in Paris, young Pablo Picasso moved from the solitary indigo grief of his Blue Period toward the tender terracotta warmth of his Rose Period—an intimate passage from melancholy into quiet hope.",
    growth:
      "Born in 1881 in Málaga, Spain, and coached from childhood by his art-teacher father, Pablo Picasso mastered academic drawing in Barcelona and Madrid before his late teens, then settled in Paris in 1900—rapidly evolving from the Blue and Rose periods into modern visual reinvention."
  },
  {
    id: "ROUSSEAU-MOONLIT-JUNGLE",
    title: "Cinematic Ambient Rousseau's Moonlit Jungle",
    artist: "Henri Rousseau",
    mood: "Emerald canopy, midnight serenade",
    youtubeUrl: "https://www.youtube.com/watch?v=6EXZzvYceKc",
    note: "Lush moonlit foliage and serene nocturnal ambience inspired by Henri Rousseau.",
    story:
      "Henri Rousseau never left France; instead, he wandered the glasshouses of the Jardin des Plantes in Paris, sketching exotic leaves and dreaming up enchanted, moonlit jungles filled with stillness and gentle wonder.",
    growth:
      "Born in 1844 in Laval, France, Henri Rousseau worked for over two decades as a Parisian municipal toll collector before retiring in his forties to paint full-time—teaching himself a luminous, imaginative style admired by Picasso and the Parisian avant-garde."
  },
  {
    id: "DALI-SURREAL-DESERT",
    title: "Cinematic Ambient Dalí's Surreal Desert",
    artist: "Salvador Dalí",
    mood: "Melting time, sapphire horizon",
    youtubeUrl: "https://www.youtube.com/watch?v=_WJ73R4thlU",
    note: "Dreamlike desert horizons and surreal stillness inspired by Salvador Dalí.",
    story:
      "Rooted in the stark sun-bleached cliffs and crystalline bays of Catalonia's Cap de Creus, Salvador Dalí's dreamscapes suspend the ticking of clocks in endless coastal silence where memory drifts beyond ordinary time.",
    growth:
      "Born in 1904 in Figueres, Catalonia, Salvador Dalí grew up sketching the rugged coast of Cadaqués before training at Madrid's Royal Academy of Fine Arts alongside Federico García Lorca and Luis Buñuel, later fusing classical precision with Parisian Surrealism."
  },
  {
    id: "MATISSE-WILD-GARDEN",
    title: "Cinematic Ambient Matisse's Wild Garden",
    artist: "Henri Matisse",
    mood: "Fauvist oasis, crimson sunset",
    youtubeUrl: "https://www.youtube.com/watch?v=65yqM-COPKQ",
    note: "Vibrant color harmony and warm sunset calm inspired by Henri Matisse.",
    story:
      "Henri Matisse famously wished for an art of 'balance, purity, and serenity—like a good armchair in which to rest from physical fatigue.' His sunlit Fauvist gardens sing with fearless color softened by effortless Mediterranean calm.",
    growth:
      "Born in 1869 in Le Cateau-Cambrésis, France, Henri Matisse first trained as a law clerk before discovering painting at age twenty while recovering from appendicitis; studying under Gustave Moreau in Paris and embracing southern light in Collioure, he pioneered Fauvism."
  },
  {
    id: "REMBRANDT-CHIAROSCURO",
    title: "Cinematic Ambient Rembrandt's Golden Chiaroscuro",
    artist: "Rembrandt",
    mood: "Sacred light, deep shadows",
    youtubeUrl: "https://www.youtube.com/watch?v=FL-1HNcVcaA",
    note: "Warm golden light emerging from deep shadows inspired by Rembrandt.",
    story:
      "In seventeenth-century Amsterdam, Rembrandt layered translucent amber and umber glazes until light appeared to glow from within the canvas itself—turning quiet rooms and solitary portraits into vessels of inner warmth.",
    growth:
      "Born in 1606 in Leiden to a miller's family, Rembrandt left university early to apprentice with Jacob van Swanenburgh and Pieter Lastman in Amsterdam, developing his soulful golden chiaroscuro and deeply human portraiture across decades of acclaim and quiet reflection."
  },
  {
    id: "VERMEER-WINDOW",
    title: "Cinematic Ambient Vermeer's Window",
    artist: "Johannes Vermeer",
    mood: "Silent light, ultramarine calm",
    youtubeUrl: "https://www.youtube.com/watch?v=MnXLH2UogZ0&pp=0gcJCccIAYcqIYzv",
    note: "Quiet window light and serene blue tones inspired by Johannes Vermeer.",
    story:
      "Painting slowly in Delft with precious lapis-lazuli ultramarine and pearl-gray daylight streaming through a left-hand leaded window, Johannes Vermeer elevated ordinary moments—reading a letter, pouring milk—into timeless sanctuary stillness.",
    growth:
      "Born in 1632 in Delft into an innkeeper and art-dealer's household, Johannes Vermeer entered the Guild of Saint Luke at twenty-one and spent his entire career in his hometown, evolving from early history canvases into tranquil domestic interiors of extraordinary optical clarity."
  },
  {
    id: "SHINYUNBOK-MOON",
    title: "Shin Yun-bok: Lovers Under the Moon",
    artist: "Shin Yun-bok",
    mood: "Joseon night romance, haegeum ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=1gmxfY1CCB8",
    note: "Moonlit Joseon night scene paired with soulful haegeum ambience.",
    story:
      "In 'Wolha Jeongin' (Lovers Under the Moon), late-Joseon master Shin Yun-bok (Hyewon) captures a quiet midnight rendezvous beside a shadowy stone wall beneath a low crescent moon. The poetic inscription beside them whispers: 'The moon tilts low and the night grows deep—two hearts know what only two hearts know,' preserving a fleeting moment of tenderness in old Hanyang.",
    growth:
      "Born around 1758 into a hereditary family of royal Dohwaseo court painters—including his acclaimed father Shin Han-pyeong—Shin Yun-bok (Hyewon) inherited disciplined ink mastery yet stepped beyond rigid court conventions to depict vivid colors, urban elegance, and heartfelt late-Joseon romance."
  },
  {
    id: "IRWOROBONGDO-THRONE",
    title: "The Throne of Joseon Kings: Irworobongdo",
    artist: "Joseon Royal Court",
    mood: "Five sacred peaks, royal ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=8IaDObjZD4s&pp=0gcJCccIAYcqIYzv",
    note: "Sun, moon, and five peaks motif paired with stately royal court ambience.",
    story:
      "'Irworobongdo' (Painting of the Sun, Moon, and Five Peaks) stood as a folding screen directly behind every Joseon monarch's throne—and tradition held the artwork was only truly complete when the king sat before it. The crimson sun and luminous moon represent cosmic yin-yang balance, while the five sacred mountains, twin waterfalls, and red pines invoke heaven's enduring blessing for peace across the land.",
    growth:
      "Rooted in the royal Bureau of Painting (Dohwaseo) founded in early Joseon Hanyang (Seoul), generations of anonymous court artisans trained through rigorous state examinations and collaborative palace workshops—refining mineral-pigment folding screens into an enduring emblem of Korean royal harmony."
  },
  {
    id: "JEONGSEON-INWANG",
    title: "Jeong Seon: Inwang Mountain After Rain",
    artist: "Jeong Seon",
    mood: "Rain-washed granite, geomungo ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=XaspU1pYalg",
    note: "Misty post-rain ridges of Inwangsan paired with deep geomungo resonance.",
    story:
      "Painted in 1751 when 'true-view' landscape master Jeong Seon (Gyeomjae) was seventy-five years old, 'Inwang Jesaekdo' depicts Seoul's Mount Inwang right after a heavy summer rain as white mist lifts from rain-darkened granite. According to Korean art lore, he brushed the scene while praying for the recovery of his lifelong friend, the poet Yi Byeong-yeon—turning familiar Korean stone and cloud into a quiet monument of devotion.",
    growth:
      "Born in 1676 in Hanyang (Seoul) right beneath Mount Inwang to a modest scholarly yangban family, Jeong Seon (Gyeomjae) studied classical ink manuals in his youth before traveling to Mount Geumgang and revolutionizing Korean art with 'jingyeong sansuhwa'—true-view landscapes brushed directly from Korea's own mountains."
  },
  {
    id: "ANGYEON-PEACH-BLOSSOM",
    title: "An Gyeon: Dream Journey to the Peach Blossom Land",
    artist: "An Gyeon",
    mood: "Dreamy valley, fine art ambience",
    youtubeUrl: "https://www.youtube.com/watch?v=SSAYkfRGa7s",
    note: "Poetic ideal landscape inspired by An Gyeon's Mongyu Dowondo.",
    story:
      "In 1447, Prince Anpyeong dreamed of wandering with a scholar friend through a mist-shrouded valley of blooming peach trees inspired by the classic fable of Peach Blossom Spring. Upon waking, he recounted the vision to royal painter An Gyeon, who completed 'Mongyu Dowondo' in just three days—unfolding uniquely from left to right as the viewer leaves steep mortal cliffs behind to enter a luminous, timeless paradise.",
    growth:
      "Born in Jigok in Chungcheong Province during early Joseon, An Gyeon (Hyeondongja) rose to lead the royal Bureau of Painting under King Sejong; studying treasured Song dynasty scrolls in Prince Anpyeong's collection, he forged a lyrical landscape style that shaped Korean ink painting for centuries."
  },
  {
    id: "VANGOGH-STARRY-NOCTURNE",
    title: "Cinematic Ambient Starry Nocturne",
    artist: "Vincent van Gogh",
    mood: "Impasto skies, starlit rivers",
    youtubeUrl: "",
    note: "Swirling impasto night sky and tranquil river reflections inspired by Vincent van Gogh.",
    story:
      "Writing to his brother Theo from southern France, Vincent van Gogh remarked that 'the night is more alive and more richly colored than the day.' Beneath the stars of Arles and Saint-Rémy, he turned trembling starlight and quiet river reflections into comforting luminous currents.",
    growth:
      "Born in 1853 in Groot-Zundert, Netherlands, Vincent van Gogh worked as an art dealer, teacher, and lay missionary before turning to art at twenty-seven—teaching himself drawing in the Netherlands, absorbing radiant Impressionist color in Paris, and creating his iconic swirling brushwork in Provence."
  }
];
