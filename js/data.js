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
 *   - musicNote  : Brief mood-matched listening note shown in the detail modal
 *   - image      : Optional relative image path (e.g., "./images/munch-moonlight-jazz.jpg")
 *                  Falls back automatically to the built-in gallery SVG if the file is not yet added.
 *   - youtubeUrl : Full https:// YouTube URL (or "" if pending)
 *   - note       : Short curatorial & listening note shown on the card and modal
 *   - story      : Continuous multi-paragraph narrative (birth, growth, and work lore)
 *                  Separate paragraphs with "\n\n" for comfortable reading in the modal.
 *   - works      : Array of 3 curated signature works ({ title, description })
 */

// ==========================================================================
// BACKGROUND MUSIC TRACK PATH (Single source of truth)
// Change this filename whenever you replace or rename the .m4a file in ./audio/
// ==========================================================================
const GALLERY_AUDIO_PATH = "./audio/quiet gallery nocturne.m4a";

// ==========================================================================
// IMAGE CACHE VERSION
// Whenever you overwrite an existing file in ./images/ with the same filename
// and push to GitHub Pages, bump this number (e.g., "1" -> "2") so browsers
// immediately load your updated artwork instead of a cached copy.
// ==========================================================================
const IMAGE_CACHE_VERSION = "3";

const HOMAGE_ITEMS = [
  {
    id: "MUNCH-MOONLIGHT-JAZZ",
    title: "Edvard Munch's Moonlight × Midnight Jazz",
    artist: "Edvard Munch",
    mood: "Luminous moonlight, nocturnal jazz",
    musicNote: "Soft midnight jazz piano, warm upright bass, and brushed percussion echoing Nordic moonlight over dark water.",
    image: "./images/munch-moonlight-jazz.png",
    youtubeUrl: "https://www.youtube.com/watch?v=ZgvBhyaz5ts",
    note: "Painterly Nordic night paired with calm midnight jazz for quiet evening listening.",
    story:
      "Born in 1863 in the quiet village of Ådalsbruk, Norway, and raised in Christiania (Oslo), Edvard Munch grew up in a household shadowed by early bereavement—losing both his mother and beloved older sister Sophie while still young. Initially enrolled in engineering to satisfy his father, Munch soon followed his deepest impulse into Oslo's Royal School of Art and Design, studying under naturalist painter Christian Krohg before traveling to Paris and Berlin. There, absorbing Post-Impressionism and Symbolism, he moved beyond surface realism to paint what he called 'living beings who breathe and feel, suffer and love.'\n\nDuring restorative summers along the calm Oslo fjord in Åsgårdstrand, Munch repeatedly painted the pale, trembling column of moonlight stretching across dark Nordic water—a recurring motif often called the 'moon-pillar.' In this study, that nocturnal hush meets slow midnight jazz, turning solitude and memory into an unhurried evening sanctuary.",
    works: [
      {
        title: "Moonlight (1893)",
        description:
          "A hushed Åsgårdstrand nocturne where pale lunar light gleams on a timber house and casts a quiet shadow across the garden wall.",
        image: "./images/Moonlight (1893).png",
      },
      {
        title: "Starry Night (1893)",
        description:
          "Deep cobalt pines and dark coastal rocks meet a luminous Nordic sky and shimmering fjord reflections in pure atmospheric stillness.",
         image: "./images/Starry Night (1893).png",
      },
      {
        title: "Melancholy (1891–1892)",
        description:
          "Sweeping shoreline curves and twilight hues echo the quiet interior thoughts of a solitary figure resting beside the sea.",
         image: "./images/Melancholy (1891-1892).png",
      },
    ]
  },
  
  {
    id: "TURNER-LIGHT",
    title: "Cinematic Ambient Turner's Light",
    artist: "J. M. W. Turner",
    mood: "Golden mist, luminous horizon",
    musicNote: "Expansive warm synth swells and slow string harmonics drifting like sunlit sea mist.",
    image: "./images/turner-light.png",
    youtubeUrl: "https://www.youtube.com/watch?v=TFPGywA5KQs",
    note: "Atmospheric golden light and flowing ocean mist inspired by J. M. W. Turner.",
    story:
      "Born in 1775 in Covent Garden, London, Joseph Mallord William Turner was the son of a barber who proudly pinned his young boy's watercolor sketches in the shop window for passersby to buy. Recognized as a prodigy, Turner entered the Royal Academy Schools at just fourteen and spent his youth hiking across Britain, Wales, and later the Swiss Alps and Venice with sketchbooks stuffed inside his coat. Trained first as a precise architectural and topographical draftsman, he gradually broke free of hard outlines, obsessing over the shifting weight of rain clouds, steam, and sunlit mist.\n\nIn his later decades, contemporaries whispered that Turner painted with 'tinted steam,' dissolving solid ships, sea spray, and harbors into pure golden vapor. Legend even recalls him asking to be lashed to a ship's mast during a snowstorm so he could witness nature's raw luminosity firsthand—a devotion to glowing air and horizon that inspires the drifting warmth of this ambient study.",
    works: [
      {
        title: "The Fighting Temeraire (1839)",
        description:
          "A historic warship glides gently toward its final berth beneath a blazing amber-and-crimson sunset mirrored across calm Thames water."
      },
      {
        title: "Rain, Steam and Speed – The Great Western Railway (1844)",
        description:
          "Swirling rain, sunlit vapor, and blurred movement dissolve industrial iron into glowing golden mist."
      },
      {
        title: "Norham Castle, Sunrise (c. 1845)",
        description:
          "An ethereal late masterwork where ruined stone walls melt almost completely into pale lemon light and shimmering morning haze."
      }
    ]
  },
  {
    id: "RODIN-ATELIER",
    title: "Cinematic Ambient Rodin's Atelier",
    artist: "Auguste Rodin",
    mood: "Bronze shadows, deep solitude",
    musicNote: "Low cello drones and hushed felt-piano chords evoking the quiet gravity of a stone-and-bronze studio.",
    image: "./images/rodin-atelier.png",
    youtubeUrl: "https://www.youtube.com/watch?v=3UzHZ88rZmc",
    note: "Sculptural bronze shadows and introspective ambient soundscapes inspired by Auguste Rodin.",
    story:
      "Born in 1840 into a modest Parisian working-class family, Auguste Rodin was nearsighted as a child and struggled in conventional schoolwork until he discovered drawing at the Petite École for decorative arts. Rejected three times from France's prestigious École des Beaux-Arts, he spent nearly two decades earning his living as an anonymous ornamental craftsman and stonecarver. Everything changed during an 1875 journey to Italy, where standing before Michelangelo's unfinished marbles freed Rodin from stiff academic polish and taught him to sculpt raw inner vitality.\n\nLater, in the high-ceilinged silence of his Paris workshop at Hôtel Biron, Rodin walked around his clay and plaster figures by shifting daylight and evening candlelight, leaving deliberate hollows and rough ridges so shadow itself became part of the form. This homage steps into that hushed bronze atelier—where stillness, weight, and solitary contemplation linger in the air.",
    works: [
      {
        title: "The Thinker (1880–1904)",
        description:
          "Originally conceived for the lintel of The Gates of Hell, this patinated bronze figure embodies deep physical gravity and silent reflection."
      },
      {
        title: "The Gates of Hell (1880–1917)",
        description:
          "A monumental bronze portal alive with nearly two hundred expressive figures emerging from deep sculptural shadow."
      },
      {
        title: "The Kiss (1882–1889)",
        description:
          "Softly modeled marble surfaces catch warm atelier light, balancing raw stone texture with serene human tenderness."
      }
    ]
  },
  {
    id: "KIMHONGDO-ORIOLES",
    title: "Kim Hong-do: Listening to Orioles on Horseback",
    artist: "Kim Hong-do",
    mood: "Peaceful Joseon ink wash, haegeum ambience",
    musicNote: "Gentle bowed haegeum melodies and airy gayageum plucks paired with tranquil spring breeze ambience.",
    image: "./images/kimhongdo-orioles.png",
    youtubeUrl: "https://www.youtube.com/watch?v=Zc8WfWvy9a0",
    note: "Serene Joseon ink wash painting paired with meditative haegeum and gayageum textures.",
    story:
      "Born in 1745 during the cultural renaissance of late Joseon Korea, Kim Hong-do—celebrated by his pen name Danwon—spent his formative years in Ansan under the warm mentorship of literati painter and critic Kang Se-hwang. Recognizing extraordinary versatility in the boy's brushwork, Kang guided him into the royal Bureau of Painting (Dohwaseo) in his early twenties. Kim Hong-do went on to become King Jeongjo's most trusted court painter, mastering everything from formal royal portraits and sacred Buddhist murals to affectionate, humorous ink sketches of wrestlers, blacksmiths, and village dancers.\n\nIn his beloved album leaf 'Masangcheongaengdo' (Listening to Orioles on Horseback), a Joseon scholar suddenly reins in his white horse along a quiet spring road, turning his head upward toward a pair of golden orioles singing among sweeping willow boughs. Beside the empty silk sky sits a gentle poem brushed by Kim's lifelong friend Yi In-mun—celebrating the quiet Joseon wisdom of pausing a hurried journey just to hear a bird's spring song.",
    works: [
      {
        title: "Listening to Orioles on Horseback (Masangcheongaengdo)",
        description:
          "An intimate ink-and-light-color scroll capturing a traveler pausing beneath spring willows to listen to two singing golden orioles."
      },
      {
        title: "Album of Genre Paintings (Danwon Pungsokdo Cheop)",
        description:
          "Twenty-five lively ink leaves celebrating everyday Joseon life—from village wrestling and weaving to dancing boys and resting farmers."
      },
      {
        title: "Gathering of Immortals (Gunseondo, 1776)",
        description:
          "A fluid eight-panel folding screen of nineteen Daoist immortals rendered with effortless, musical brushwork and airy open space."
      }
    ]
  },
  {
    id: "FANKUAN-MOUNTAINS",
    title: "Fan Kuan: Travelers Among Mountains and Streams",
    artist: "Fan Kuan",
    mood: "Monumental ink art, guzheng ambience",
    musicNote: "Unhurried guzheng resonance and distant mountain wind mirroring Song-dynasty peaks veiled in cloud.",
    image: "./images/fankuan-mountains.png",
    youtubeUrl: "https://www.youtube.com/watch?v=SnzRSu3rroo",
    note: "Towering Song dynasty mountain ink art accompanied by calm guzheng soundscapes.",
    story:
      "Born around 960 in Huayuan, Shaanxi, during China's Northern Song dynasty, Fan Kuan was remembered by chroniclers as a broad-minded, unhurried recluse who preferred mountain air and simple clothes over courtly ambition. As a young painter, he faithfully studied the ink traditions of masters Li Cheng and Jing Hao, yet eventually sighed that learning from earlier teachers could never equal learning from nature itself—and even better, learning directly from one's own heart. Retreating into the rugged Zhongnan and Taihua mountains, he sat through snowstorms, mist, and moonlight until he invented his iconic 'raindrop' (yudian) ink strokes to capture weathered granite.\n\nHis sole universally surviving masterpiece, 'Travelers Among Mountains and Streams' (Xishan Xinglütu), rises nearly seven feet tall in a single overwhelming massif veiled by a floating white band of mist. Only when the eye drifts down to the lower right corner does it notice a tiny mule caravan winding beside a stream—a quiet Daoist parable of human humility and peace before the eternal grandeur of earth and sky.",
    works: [
      {
        title: "Travelers Among Mountains and Streams (Xishan Xinglütu, c. 1000)",
        description:
          "Fan Kuan's towering Northern Song hanging scroll pairing a colossal mist-belted massif with a tiny passing caravan below."
      },
      {
        title: "Sitting Alone by a Stream (Linliu Duzuotu, attributed)",
        description:
          "A tranquil Song-tradition ink landscape depicting a solitary scholar resting beside rushing mountain water beneath ancient pines."
      },
      {
        title: "Snowy Peaks and Cold Forest (Xueshan Xiaositu, Fan Kuan school)",
        description:
          "Crisp winter cliffs and quiet snow-dusted ridges reflecting the monumental austerity and contemplative silence of Fan Kuan's lineage."
      }
    ]
  },
  {
    id: "CARAVAGGIO-SHADOW",
    title: "Cinematic Ambient Caravaggio's Shadow",
    artist: "Caravaggio",
    mood: "Dramatic tenebrism, midnight solitude",
    musicNote: "Deep baroque string tones and shadowed minor pads illuminated by sparse, warm solo notes.",
    image: "./images/caravaggio-shadow.png",
    youtubeUrl: "https://www.youtube.com/watch?v=rDci3t8JNSg&pp=0gcJCccIAYcqIYzv",
    note: "High-contrast chiaroscuro and deep baroque shadows with slow ambient music.",
    story:
      "Born Michelangelo Merisi in Milan in 1571 and raised in the small Lombardy town of Caravaggio after the plague claimed his father and grandfather, the young artist apprenticed at thirteen under painter Simone Peterzano before arriving nearly penniless in Rome in his early twenties. Rather than copying idealized antique statues, Caravaggio invited tavern musicians, street laborers, and pilgrims straight into his studio, painting worn hands, weathered brows, and fruit bruised by time with startling honesty.\n\nTo heighten this visceral intimacy, he worked in darkened rooms illuminated by a single high window or lantern—pioneering 'tenebrism,' where deep velvety darkness surrounds a piercing diagonal shaft of light. Stripped of noise and distraction, his quiet nocturnal shadows transform every illuminated gesture into something hushed, timeless, and deeply contemplative.",
    works: [
      {
        title: "The Calling of Saint Matthew (1599–1600)",
        description:
          "A piercing beam of warm window light cuts across a shadowed Roman counting room, turning an ordinary table into a moment of stillness and grace."
      },
      {
        title: "Supper at Emmaus (1601)",
        description:
          "Rich crimson drapery, glowing tabletop fruit, and dramatic candlelight freeze a quiet dinner in breathless recognition."
      },
      {
        title: "Basket of Fruit (c. 1599)",
        description:
          "One of Western art's earliest independent still lifes, celebrating bruised figs, crisp leaves, and fleeting natural beauty against warm light."
      }
    ]
  },
  {
    id: "COROT-MIST",
    title: "Healing Music: Corot's Morning Mist",
    artist: "Camille Corot",
    mood: "Lyrical forest, serene river",
    musicNote: "Delicate solo piano arpeggios and soft woodland air tailored for quiet early-morning calm.",
    image: "./images/corot-mist.png",
    youtubeUrl: "https://www.youtube.com/watch?v=sTBbs_Zo4kk",
    note: "Misty morning landscapes and gentle piano harmonies inspired by Camille Corot.",
    story:
      "Born in 1796 to prosperous Parisian merchants, Jean-Baptiste-Camille Corot spent years reluctantly working as a draper's apprentice because his father doubted painting could ever sustain a life. Only at age twenty-six, after receiving a modest family stipend, did Corot finally claim his calling—studying under classical landscapists before setting off to sketch sunlit ruins in Italy and winding woodland paths around Barbizon and Ville-d'Avray. Beloved by younger artists as 'Père Corot' for his generosity, he quietly bridged classical landscape structure and the birth of Impressionism.\n\nCorot loved to rise before daybreak, setting his easel beside a pond just as pale silver-green mist hovered above still water and feathery tree canopies caught the first soft breath of sun. His poetic 'souvenir' landscapes were never about dramatic spectacle, but about preserving the tender, unhurried hush of an early morning walk.",
    works: [
      {
        title: "Souvenir of Mortefontaine (1864)",
        description:
          "Feathery silver-green trees lean softly over a misty lake in Corot's quintessential poetic memory of early morning stillness."
      },
      {
        title: "Ville-d'Avray (c. 1867)",
        description:
          "Gentle reflections shimmer on the ponds near Corot's family country home, bathed in hushed pearl-gray dawn light."
      },
      {
        title: "The Bridge at Narni (1826)",
        description:
          "A luminous open-air Italian oil sketch capturing sunlit Roman arches and warm southern air with effortless immediacy."
      }
    ]
  },
  {
    id: "KLIMT-GOLDEN-MOSAIC",
    title: "Beyond the Golden Mosaic: Entering the Luminous Klimt Dream",
    artist: "Gustav Klimt",
    mood: "Golden mosaic, luminous dream",
    musicNote: "Shimmering ethereal vocals, warm harp overtones, and gilded ambient textures for restorative dreaming.",
    image: "./images/klimt-golden-mosaic.png",
    youtubeUrl: "https://www.youtube.com/watch?v=rxL6OkD1kag",
    note: "Gilded ornamental glow and cinematic vocal ambience inspired by Gustav Klimt.",
    story:
      "Born in 1862 in Baumgarten on the outskirts of Vienna, Gustav Klimt grew up watching his father—a Bohemian gold engraver—work intricate patterns into precious metal, a childhood intimacy with craft that quietly shaped his entire vision. Entering the Vienna School of Arts and Crafts at fourteen alongside his brothers, Klimt first rose to fame painting refined classical murals for grand imperial theaters along the Ringstraße. Yet as the nineteenth century waned, he broke decisively with conservative academies, co-founding the Vienna Secession in 1897 to champion artistic freedom and decorative unity.\n\nA pivotal turning point arrived in 1903 when Klimt traveled to Ravenna, Italy, and stood spellbound before the sixth-century Byzantine mosaics gleaming inside San Vitale. Returning to Vienna, he began laying genuine gold and silver leaf onto his canvases, ushering in his celebrated Golden Phase—where flat geometric shimmer wraps human tenderness in a luminous, timeless dreamscape.",
    works: [
      {
        title: "The Kiss (1907–1908)",
        description:
          "Klimt's radiant Golden Phase pinnacle, enveloping two embracing figures in gold leaf, floral meadow hues, and Byzantine mosaic geometry."
      },
      {
        title: "Portrait of Adele Bloch-Bauer I (1907)",
        description:
          "Layered oil, gold, and silver leaf weave shimmering spirals and sacred stillness into one of Vienna's most luminous portraits."
      },
      {
        title: "The Tree of Life, Stoclet Frieze (1905–1909)",
        description:
          "Curving golden branches unfurl in hypnotic spirals symbolizing continuity, calm harmony, and the union of earth and sky."
      }
    ]
  },
  {
    id: "MONET-MOONLIT-REFLECTION",
    title: "Cinematic Ambient Moonlit Reflection: Monet's Luminous Symphony",
    artist: "Claude Monet",
    mood: "Luminous symphony, dreamlike lotus pond",
    musicNote: "Impressionistic piano ripples and translucent orchestral pads reflecting still Giverny water.",
    image: "./images/monet-moonlit-reflection.png",
    youtubeUrl: "https://www.youtube.com/watch?v=Jz_a0i4_e2Q",
    note: "Shimmering water reflections and serene lotus pond ambience inspired by Claude Monet.",
    story:
      "Born in Paris in 1840 and raised in the breezy Normandy port of Le Havre, Claude Monet first earned pocket money as a teenager drawing sharp charcoal caricatures of local townsfolk. His life changed when marine painter Eugène Boudin invited him outdoors to paint directly beneath the open coastal sky—convincing Monet that the true subject of art was not static objects, but the fleeting life of light and air. Through lean years in Paris, Argenteuil, and Vétheuil, he pioneered Impressionism by painting the same haystacks, cathedrals, and riverbanks across shifting hours and seasons.\n\nIn his later decades at Giverny, Monet diverted a small stream to build a lush Japanese-inspired water garden filled with weeping willows, iris banks, and drifting water lilies. Painting beside that pond for nearly thirty years—even as cataracts dimmed his sight—he dissolved horizon lines completely so sky, clouds, and blossoms floated together as one tranquil mirror of light.",
    works: [
      {
        title: "Water Lilies (Nymphéas, 1899–1926)",
        description:
          "Monet's meditative Giverny series where floating blossoms, willow shadows, and drifting clouds dissolve into pure liquid light."
      },
      {
        title: "Impression, Sunrise (1872)",
        description:
          "A misty Le Havre harbor lit by a single glowing orange sun—the spontaneous dawn sketch that gave Impressionism its name."
      },
      {
        title: "Rouen Cathedral Series (1892–1894)",
        description:
          "Over thirty studies of one Gothic façade capturing how dawn mist, noon gold, and blue dusk continuously transform stone."
      }
    ]
  },
  {
    id: "DAVINCI-STUDIO",
    title: "Cinematic Ambient Da Vinci's Studio",
    artist: "Leonardo da Vinci",
    mood: "Golden proportions, sfumato twilight",
    musicNote: "Subtle chamber strings and warm lute-like plucks balanced in tranquil Renaissance proportion.",
    image: "./images/davinci-studio.png",
    youtubeUrl: "https://www.youtube.com/watch?v=tS9UdwnTbqQ",
    note: "Soft sfumato shadows and quiet Renaissance mystery inspired by Leonardo da Vinci.",
    story:
      "Born in 1452 in the Tuscan hillside town of Vinci as the illegitimate son of a notary and a local peasant woman, Leonardo grew up free of rigid scholarly Latin, spending his boyhood wandering olive groves and sketching flowing streams, bird wings, and mountain strata. Around age fourteen he entered Andrea del Verrocchio's bustling Florentine workshop, where he learned painting, bronze casting, optics, and engineering side by side. Across Florence, the ducal court of Milan, and his final years in France, he filled thousands of mirror-written notebook pages seeking the hidden harmony linking human anatomy, swirling water, and music.\n\nLeonardo described his signature painting technique, 'sfumato,' as blending light and shadow 'without lines or borders, in the manner of smoke.' Working slowly by quiet studio twilight with gossamer-thin oil glazes, he gave his canvases a serene, breathing mystery that invites the viewer to linger in silence.",
    works: [
      {
        title: "Mona Lisa (c. 1503–1519)",
        description:
          "Soft sfumato glazes wrap an enigmatic smile and a misty, winding mountain valley in serene Renaissance twilight."
      },
      {
        title: "The Virgin of the Rocks (1483–1486)",
        description:
          "Velvety grotto shadows, delicate botanical studies, and gentle hand gestures create a hushed sanctuary of light and water."
      },
      {
        title: "The Last Supper (c. 1495–1498)",
        description:
          "Masterful linear perspective and geometric calm center a dramatic human moment inside Milan's Santa Maria delle Grazie."
      }
    ]
  },
  {
    id: "MICHELANGELO-SISTINE",
    title: "Cinematic Ambient Michelangelo's Sistine",
    artist: "Michelangelo",
    mood: "Divine light, sculpted grandeur",
    musicNote: "Cathedral-reverb choral pads and slow resonant organ warmth echoing a hushed vaulted sanctuary.",
    image: "./images/michelangelo-sistine.png",
    youtubeUrl: "https://www.youtube.com/watch?v=9DBvGLFqYwM&pp=0gcJCccIAYcqIYzv",
    note: "Sculptural grandeur and luminous sanctuary ambience inspired by Michelangelo.",
    story:
      "Born in 1475 in Caprese, Tuscany, Michelangelo Buonarroti was nursed as an infant in the stonecutting village of Settignano, later joking that he had drawn in his love of hammer and chisel with his wet-nurse's milk. Despite his father's early objections, he apprenticed briefly in Domenico Ghirlandaio's fresco workshop before Lorenzo de' Medici welcomed the gifted teenager into Florence's sculpture garden to study antique marble alongside humanist poets and philosophers. Though he always considered himself a sculptor first, his mastery of anatomy and architectural grace transformed every medium he touched.\n\nWhen Pope Julius II summoned him to paint the vast barrel vault of the Sistine Chapel in 1508, Michelangelo worked for four solitary years atop soaring wooden scaffolding, brushing frescoes into wet plaster by flickering light. High above the stone floor, he infused painted figures with the quiet nobility and enduring weight of carved marble—an atmosphere of hushed sanctuary reflected in this study.",
    works: [
      {
        title: "The Sistine Chapel Ceiling (1508–1512)",
        description:
          "A breathtaking fresco cycle crowned by The Creation of Adam, uniting sculptural gravity with luminous Renaissance architecture."
      },
      {
        title: "David (1501–1504)",
        description:
          "Carved from a single towering block of Carrara marble, capturing poised calm and focused courage in the stillness before action."
      },
      {
        title: "Pietà (1498–1499)",
        description:
          "Polished marble drapery flows with impossible softness, holding grief in quiet, timeless dignity inside St. Peter's Basilica."
      }
    ]
  },
  {
    id: "RUBENS-BAROQUE",
    title: "Cinematic Ambient Rubens' Baroque Paradise",
    artist: "Peter Paul Rubens",
    mood: "Golden radiance, epic splendor",
    musicNote: "Warm golden string swells and rich low brass undertones celebrating calm Baroque abundance.",
    image: "./images/rubens-baroque.png",
    youtubeUrl: "https://www.youtube.com/watch?v=hlRkAi3vsso&pp=0gcJCccIAYcqIYzv",
    note: "Warm baroque radiance and expansive visual harmony inspired by Peter Paul Rubens.",
    story:
      "Born in 1577 in Siegen during his family's political exile and raised in Antwerp, Peter Paul Rubens received a thorough classical humanist education in Latin, literature, and diplomacy before apprenticing with Flemish masters including Otto van Veen. At twenty-three, he journeyed to Italy for eight transformative years—serving the Duke of Mantua while studying Titian's warm Venetian glazes, Michelangelo's heroic forms, and Caravaggio's theatrical light. Returning to Antwerp, he built Northern Europe's most celebrated workshop while also acting as a peace-seeking envoy across royal European courts.\n\nIn his later years at his country estate, Het Steen, Rubens turned increasingly toward sunlit Flemish landscapes bathed in sweeping golden light and luminous atmospheric depth. Far from mere courtly pomp, his warm Baroque radiance celebrates abundance, motion, and the restorative beauty of a harmonious world.",
    works: [
      {
        title: "An Autumn Landscape with a View of Het Steen (c. 1636)",
        description:
          "A sweeping golden morning over Rubens' own Brabant countryside, radiating warmth, misty distance, and unhurried peace."
      },
      {
        title: "The Garden of Love (c. 1633)",
        description:
          "Rich amber glazes, sunlit foliage, and flowing Baroque rhythm celebrate companionship and joyful serenity."
      },
      {
        title: "The Descent from the Cross (1612–1614)",
        description:
          "Dramatic diagonal lighting and deep Venetian color balance solemn devotion with sculptural elegance in Antwerp Cathedral."
      }
    ]
  },
  {
    id: "CEZANNE-LANDSCAPE",
    title: "Healing Music: The Geometry of Nature — Cézanne's Landscape",
    artist: "Paul Cézanne",
    mood: "Warm sun, structured nature",
    musicNote: "Steady, sunlit acoustic piano chords and soft Provençal warmth shaped for grounded focus.",
    image: "./images/cezanne-landscape.png",
    youtubeUrl: "https://www.youtube.com/watch?v=2XlPMcgcDU8&pp=0gcJCccIAYcqIYzv",
    note: "Sunlit provincial planes and calm structural balance inspired by Paul Cézanne.",
    story:
      "Born in 1839 in Aix-en-Provence to a wealthy banker, Paul Cézanne spent his boyhood roaming sun-baked limestone hills with his school friend Émile Zola before reluctantly studying law to appease his father. Moving to Paris in his twenties, he painted moody early canvases until Impressionist mentor Camille Pissarro patiently taught him to brighten his palette and observe nature directly outdoors. Yet Cézanne longed for something more enduring than fleeting shimmer—seeking, as he famously said, to 'make of Impressionism something solid and durable, like the art of the museums.'\n\nReturning home to Provence, he painted Mont Sainte-Victoire over sixty times across shifting seasons, building pine groves, ochre rooftops, and mountain ridges from patient, rhythmic patches of warm and cool color. That quiet, meditative search for underlying order earned him the devotion of Picasso and Matisse as the spiritual father of modern painting.",
    works: [
      {
        title: "Mont Sainte-Victoire Series (1882–1906)",
        description:
          "Dozens of sunlit studies distilling Provence's beloved limestone peak into calm, interlocking planes of ochre, pine green, and sky blue."
      },
      {
        title: "Still Life with Apples and Oranges (c. 1899)",
        description:
          "Warm fruit, white drapery, and subtle shifts of perspective turn a quiet tabletop into a symphony of color and balance."
      },
      {
        title: "The Card Players (1890–1895)",
        description:
          "Unflappable Provençal farmhands sit in hushed concentration, rendered with sculptural stillness and earthy dignity."
      }
    ]
  },
  {
    id: "MUNCH-GOLDEN-SUN",
    title: "Cinematic Ambient Munch's Golden Sun",
    artist: "Edvard Munch",
    mood: "Radiant dawn, prismatic light",
    musicNote: "Bright morning ambient chords and rising orchestral warmth capturing first sunlight over Nordic cliffs.",
    image: "./images/munch-golden-sun.png",
    youtubeUrl: "https://www.youtube.com/watch?v=qNMn58LLhQc&pp=0gcJCccIAYcqIYzv",
    note: "Radiant Nordic dawn and prismatic light inspired by Edvard Munch.",
    story:
      "Born in 1863 in Norway, Edvard Munch spent his youth and early career wrestling with memory, anxiety, and bohemian intensity across Oslo, Paris, and Berlin—producing landmark psychological works like his 'Frieze of Life.' Following a severe nervous breakdown in 1908 and months of quiet convalescence in Copenhagen, Munch returned home to Norway determined to reconnect with fresh air, sunlight, and the healing rhythm of coastal life. Settling in the sunlit seaside town of Kragerø and later his wooded estate at Ekely, his palette opened into sweeping warmth and clarity.\n\nThere he conceived 'The Sun,' a monumental mural for the University of Oslo Festival Hall depicting a blazing golden dawn bursting above dark sea cliffs in prismatic rays of yellow, emerald, and violet. Standing as a testament to survival and renewal, the work transforms long Nordic winters into an expansive hymn to morning light.",
    works: [
      {
        title: "The Sun (1911)",
        description:
          "A monumental radiant dawn rising over Kragerø's rocky fjord, scattering prismatic warmth across the University of Oslo Festival Hall."
      },
      {
        title: "Girls on the Pier (1901)",
        description:
          "Glowing Nordic twilight, deep mirroring trees, and quiet white dresses capture the luminous hush of a northern summer evening."
      },
      {
        title: "The Dance of Life (1899–1900)",
        description:
          "A poetic coastal panorama tracing youth, memory, and quiet acceptance beneath a glowing column of moonlit sea."
      }
    ]
  },
  {
    id: "MUNCH-MOONLIGHT-SHORE",
    title: "Cinematic Ambient Munch's Moonlight",
    artist: "Edvard Munch",
    mood: "Ethereal starlit shore, midnight serenade",
    musicNote: "Slow nocturnal piano and gentle fjord-tide pads designed for late-night stillness.",
    image: "./images/munch-moonlight-shore.png",
    youtubeUrl: "https://www.youtube.com/watch?v=cYCj64UZI7Q",
    note: "Ethereal starlit shore and quiet midnight serenade inspired by Edvard Munch.",
    story:
      "Born in 1863 in Løten, Norway, Edvard Munch trained at Oslo's Royal School of Art and Design before discovering the expressive liberty of French Post-Impressionism in Paris. Though he traveled widely across Europe, his artistic anchor always remained the small coastal village of Åsgårdstrand on the Oslo fjord, where he bought a humble wooden cottage and walked the curved pebble shoreline at dusk. In that quiet retreat, he stripped away unnecessary detail, letting sweeping coastlines and deep indigo skies speak directly for inner feeling.\n\nIn his moonlit shore studies, solitary silhouettes pause along the water's edge beneath northern twilight where summer night never turns wholly black. The rhythmic curve of the beach and soft shimmer across the fjord create a hushed midnight serenade suspended between dream and memory.",
    works: [
      {
        title: "Summer Night's Dream / The Voice (1893)",
        description:
          "Tall coastal pines frame a luminous yellow moonbeam across still fjord water in one of Munch's most hypnotic nocturnes."
      },
      {
        title: "Two Human Beings: The Lonely Ones (1899)",
        description:
          "Two quiet silhouettes gaze out across an endless pale sea, expressing unspoken longing through minimalist color and shoreline rhythm."
      },
      {
        title: "The Scream (1893)",
        description:
          "Swirling blood-orange clouds over Oslo's fjord turned an unforgettable sunset walk into modern art's defining emblem of inner emotion."
      }
    ]
  },
  {
    id: "PICASSO-BLUE-ROSE",
    title: "Healing Music: The Blue & Rose Epoch — Picasso's Melancholy",
    artist: "Pablo Picasso",
    mood: "Soft twilight, emotional ambience",
    musicNote: "Intimate nylon-string guitar notes and tender twilight harmonies moving gently from indigo to rose.",
    image: "./images/picasso-blue-rose.png",
    youtubeUrl: "https://www.youtube.com/watch?v=5EKjGVVAzbk",
    note: "Poetic twilight tones and gentle introspection inspired by Pablo Picasso.",
    story:
      "Born in 1881 in Málaga, Spain, Pablo Picasso learned academic drawing at the knee of his father, an art teacher who reportedly handed his own brushes and palette to his teenage son upon realizing the boy's astonishing gift. After mastering traditional portraiture in Barcelona and Madrid, young Picasso moved to Paris in 1900, immersing himself in the bohemian studios of Montmartre. Though he would later shatter visual conventions through Cubism, his earliest Parisian years were marked by poverty, vulnerability, and deep human empathy.\n\nShaken by the sudden loss of his close friend Carles Casagemas in 1901, Picasso entered his Blue Period—painting solitary guitarists, wanderers, and quiet rooms washed in cool indigo twilight. By 1904, as love and gentler fortune entered his life at the Bateau-Lavoir studio, those somber blues softened into the tender terracotta and pale rose tones of traveling acrobats, capturing a poetic passage from grief toward quiet hope.",
    works: [
      {
        title: "The Old Guitarist (1903–1904)",
        description:
          "A solitary blind musician bends tenderly over a warm brown guitar—the soulful centerpiece of Picasso's meditative Blue Period."
      },
      {
        title: "Family of Saltimbanques (1905)",
        description:
          "Wandering circus performers stand quietly beneath an open pale sky in soft ochre and rose hues, capturing gentle Rose Period poetry."
      },
      {
        title: "La Vie (1903)",
        description:
          "Elongated figures bathed in twilight indigo contemplate memory, compassion, and quiet human resilience."
      }
    ]
  },
  {
    id: "ROUSSEAU-MOONLIT-JUNGLE",
    title: "Cinematic Ambient Rousseau's Moonlit Jungle",
    artist: "Henri Rousseau",
    mood: "Emerald canopy, midnight serenade",
    musicNote: "Soft nocturnal flute phrases and lush emerald pads evoking an enchanted moonlit conservatory.",
    image: "./images/rousseau-moonlit-jungle.png",
    youtubeUrl: "https://www.youtube.com/watch?v=6EXZzvYceKc",
    note: "Lush moonlit foliage and serene nocturnal ambience inspired by Henri Rousseau.",
    story:
      "Born in 1844 in the northwestern French town of Laval to a plumber's family, Henri Rousseau had no formal academy education and spent more than twenty years working calmly as a municipal toll collector in Paris—earning the affectionate nickname 'Le Douanier' (The Customs Officer). Teaching himself to paint on weekends and retiring early in his forties to devote himself wholly to art, he endured years of mocking laughter from conservative critics before young avant-garde visionaries—including Pablo Picasso and Guillaume Apollinaire—celebrated his pure, untamed poetic voice.\n\nRemarkably, Rousseau never once left France or set foot in a tropical rainforest. Instead, he spent serene afternoons sketching exotic ferns and palms inside the glass conservatories of Paris's Jardin des Plantes, weaving botanical studies and childlike imagination into enchanted moonlit jungles glowing with emerald stillness and dreamlike wonder.",
    works: [
      {
        title: "The Sleeping Gypsy (1897)",
        description:
          "A wandering musician slumbers peacefully beside a mandolin under a silver full moon while a curious lion pauses in hushed wonder."
      },
      {
        title: "The Dream (1910)",
        description:
          "Rousseau's lush final masterpiece fills the canvas with giant emerald leaves, glowing lotus blossoms, and a quiet flute player at night."
      },
      {
        title: "The Snake Charmer (1907)",
        description:
          "Silver moonlight filters through dense tropical silhouettes as a mysterious nocturnal melody enchants the shadowed riverbank."
      }
    ]
  },
  {
    id: "DALI-SURREAL-DESERT",
    title: "Cinematic Ambient Dalí's Surreal Desert",
    artist: "Salvador Dalí",
    mood: "Melting time, sapphire horizon",
    musicNote: "Weightless slow-evolving synth horizons and distant chimes where ordinary tempo softly dissolves.",
    image: "./images/dali-surreal-desert.png",
    youtubeUrl: "https://www.youtube.com/watch?v=_WJ73R4thlU",
    note: "Dreamlike desert horizons and surreal stillness inspired by Salvador Dalí.",
    story:
      "Born in 1904 in Figueres, Catalonia, Salvador Dalí spent sunlit childhood summers along the wind-carved cliffs and crystalline coves of Cadaqués and Cap de Creus—geological forms that etched themselves permanently into his visual imagination. Showing precocious draftsmanship early on, he trained at Madrid's Royal Academy of Fine Arts, where friendships with poet Federico García Lorca and filmmaker Luis Buñuel broadened his appetite for mystery and cinema. Moving to Paris in the late 1920s, he joined the Surrealists and fused Dutch Old Master precision with the logic of dreams.\n\nIn his serene desert and coastal horizons—famously echoed in his melting pocket watches inspired by watching soft Camembert cheese warm in the Mediterranean sun—rigid clocks lose their authority. Beneath endless sapphire skies and long twilight shadows, ordinary time dissolves into tranquil, weightless stillness.",
    works: [
      {
        title: "The Persistence of Memory (1931)",
        description:
          "Soft melting pocket watches rest quietly beneath Catalonia's sunlit coastal cliffs, suspending ordinary time in dreamlike silence."
      },
      {
        title: "Swans Reflecting Elephants (1937)",
        description:
          "Mirror-still lake water transforms graceful swans and gnarled trees into a poetic optical illusion bathed in warm autumn hues."
      },
      {
        title: "The Temptation of St. Anthony (1946)",
        description:
          "Vast desert horizons and soaring cloud light frame weightless, spindle-legged visions drifting across serene Spanish twilight."
      }
    ]
  },
  {
    id: "MATISSE-WILD-GARDEN",
    title: "Cinematic Ambient Matisse's Wild Garden",
    artist: "Henri Matisse",
    mood: "Fauvist oasis, crimson sunset",
    musicNote: "Warm Mediterranean chords and sunlit acoustic tones crafted for effortless, joyful relaxation.",
    image: "./images/matisse-wild-garden.png",
    youtubeUrl: "https://www.youtube.com/watch?v=65yqM-COPKQ",
    note: "Vibrant color harmony and warm sunset calm inspired by Henri Matisse.",
    story:
      "Born in 1869 in the gray industrial town of Le Cateau-Cambrésis in northern France, Henri Matisse originally studied law and worked as a court clerk until an attack of appendicitis confined him to bed at age twenty. When his mother brought him a box of paints to pass the quiet hours, Matisse felt he had discovered 'a kind of paradise'—soon moving to Paris to study under the open-minded symbolist Gustave Moreau. During a radiant summer of 1905 in the Mediterranean fishing village of Collioure, he liberated color from literal imitation, leading the movement startled critics called Fauvism ('wild beasts').\n\nDespite that fiery nickname, Matisse's deepest aspiration was deeply peaceful: he famously dreamed of 'an art of balance, of purity and serenity, devoid of troubling or depressing subject matter—like a good armchair in which to rest from physical fatigue.' Even into his eighties, cutting luminous colored paper with scissors from his bed in Nice, he turned sunlit gardens into sanctuaries of joyful calm.",
    works: [
      {
        title: "The Joy of Life (Le Bonheur de vivre, 1905–1906)",
        description:
          "Glowing Fauvist yellows, soft rose-pinks, and lyrical arabesques create an idyllic Mediterranean clearing of pure color harmony."
      },
      {
        title: "The Red Studio (1911)",
        description:
          "A fearless wash of warm Venetian red transforms Matisse's Issy-les-Moulineaux studio into a calm, floating sanctuary of art and memory."
      },
      {
        title: "The Dance (1910)",
        description:
          "Pure terracotta, deep cobalt, and emerald green unite five flowing figures in effortless rhythmic balance."
      }
    ]
  },
  {
    id: "REMBRANDT-CHIAROSCURO",
    title: "Cinematic Ambient Rembrandt's Golden Chiaroscuro",
    artist: "Rembrandt",
    mood: "Sacred light, deep shadows",
    musicNote: "Rich, candlelit cello and warm low-register piano layers glowing gently through quiet Dutch shadow.",
    image: "./images/rembrandt-chiaroscuro.png",
    youtubeUrl: "https://www.youtube.com/watch?v=FL-1HNcVcaA",
    note: "Warm golden light emerging from deep shadows inspired by Rembrandt.",
    story:
      "Born in 1606 in the Dutch university city of Leiden as the son of a windmill owner, Rembrandt Harmenszoon van Rijn left Latin studies early to apprentice with local painter Jacob van Swanenburgh and later Pieter Lastman in Amsterdam. Moving permanently to bustling Amsterdam in his mid-twenties, he rose swiftly to prominence through commissioned portraits, luminous etchings, and sweeping biblical narratives. Yet personal sorrow—the early deaths of his wife Saskia and three children, followed by financial bankruptcy—only deepened the quiet compassion etched into his later brushstrokes.\n\nUsing thick impasto highlights alongside dozens of translucent amber and umber glazes, Rembrandt crafted a golden chiaroscuro where light seems to radiate gently from inside the human spirit rather than merely striking the surface. In his shadowed rooms, solitude feels warm, dignified, and deeply consoling.",
    works: [
      {
        title: "The Night Watch (1642)",
        description:
          "Golden spotlight accents and velvety Dutch shadows turn an Amsterdam militia portrait into living theatrical light."
      },
      {
        title: "The Return of the Prodigal Son (c. 1668)",
        description:
          "Painted near the end of Rembrandt's life, warm ochre light bathes an embrace of quiet forgiveness and deep tenderness."
      },
      {
        title: "Self-Portrait with Two Circles (c. 1665–1669)",
        description:
          "Honest, unhurried impasto strokes capture an aging master standing calmly in warm shadow with brushes in hand."
      }
    ]
  },
  {
    id: "VERMEER-WINDOW",
    title: "Cinematic Ambient Vermeer's Window",
    artist: "Johannes Vermeer",
    mood: "Silent light, ultramarine calm",
    musicNote: "Crystalline felt piano and sparse chamber strings mirroring cool northern daylight through leaded glass.",
    image: "./images/vermeer-window.png",
    youtubeUrl: "https://www.youtube.com/watch?v=MnXLH2UogZ0&pp=0gcJCccIAYcqIYzv",
    note: "Quiet window light and serene blue tones inspired by Johannes Vermeer.",
    story:
      "Born in 1632 in Delft in the Dutch Republic, Johannes Vermeer grew up in an innkeeper and art-dealer's household overlooking the city's bustling market square. Admitted as a master into Delft's Guild of Saint Luke at twenty-one, he lived his entire quiet life within his hometown, working with remarkable patience—producing perhaps only two or three paintings a year and leaving fewer than forty known works behind. Progressing from larger early historical canvases, he found his true voice in small, jewel-like domestic interiors.\n\nPainting with rare lapis-lazuli ultramarine and luminous lead-tin yellow, Vermeer repeatedly staged a leaded casement window on the left side of a quiet room, letting cool northern pearl light glide across tiled floors, maps, and absorbed figures reading letters or pouring milk. Through that crystalline hush, an ordinary afternoon becomes a timeless sanctuary of peace.",
    works: [
      {
        title: "Girl with a Pearl Earring (c. 1665)",
        description:
          "Precious ultramarine blue, warm ochre, and two tiny dots of white paint conjure an unforgettable glimmer of quiet intimacy."
      },
      {
        title: "The Milkmaid (c. 1658)",
        description:
          "Cool daylight from a left-hand window elevates the simple act of pouring milk into monumental domestic stillness."
      },
      {
        title: "View of Delft (c. 1660–1661)",
        description:
          "Soft passing clouds and shimmering canal water mirror Vermeer's hometown in luminous pearl-and-amber clarity."
      }
    ]
  },
  {
    id: "SHINYUNBOK-MOON",
    title: "Shin Yun-bok: Lovers Under the Moon",
    artist: "Shin Yun-bok",
    mood: "Joseon night romance, haegeum ambience",
    musicNote: "Soulful solo haegeum and soft nocturnal bamboo breezes echoing a whispered moonlit rendezvous.",
    image: "./images/shinyunbok-moon.png",
    youtubeUrl: "https://www.youtube.com/watch?v=1gmxfY1CCB8",
    note: "Moonlit Joseon night scene paired with soulful haegeum ambience.",
    story:
      "Born around 1758 into a prestigious hereditary lineage of royal Dohwaseo court painters—including his acclaimed father Shin Han-pyeong—Shin Yun-bok (known by his pen name Hyewon) inherited disciplined ink control and delicate linework from childhood. Yet while official court painting prized austere Confucian restraint, Hyewon quietly turned his gaze toward the vibrant streets, river picnics, and moonlit alleys of late-Joseon Hanyang (Seoul). Blending crisp ink contours with unusually luminous mineral blues, crimsons, and yellows, he captured the tender emotional world of women, musicians, and young aristocrats.\n\nHis celebrated album leaf 'Wolha Jeongin' (Lovers Under the Moon) reveals a secret midnight meeting beside a shadowy tiled wall under a tilted crescent moon. In the corner, a poetic inscription whispers: 'The moon tilts low and the night grows deep—two hearts know what only two hearts know,' preserving a breath of timeless longing in silent ink and soft haegeum resonance.",
    works: [
      {
        title: "Lovers Under the Moon (Wolha Jeongin)",
        description:
          "A hushed midnight tryst beside a shadowed Joseon alley wall beneath a tilted crescent moon and tender poetic calligraphy."
      },
      {
        title: "Dano Day (Dano Pungjeong)",
        description:
          "Vibrant crimson skirts, cool stream waters, and graceful swinging motion capture the lively joy of a traditional spring festival."
      },
      {
        title: "Portrait of a Beauty (Miindo)",
        description:
          "Delicate ink lines and luminous indigo-and-crimson silk folds create Joseon painting's most celebrated portrait of quiet grace."
      }
    ]
  },
  {
    id: "IRWOROBONGDO-THRONE",
    title: "The Throne of Joseon Kings: Irworobongdo",
    artist: "Joseon Royal Court",
    mood: "Five sacred peaks, royal ambience",
    musicNote: "Stately Korean court-inspired strings, resonant chimes, and serene ceremonial drones.",
    image: "./images/irworobongdo-throne.png",
    youtubeUrl: "https://www.youtube.com/watch?v=8IaDObjZD4s&pp=0gcJCccIAYcqIYzv",
    note: "Sun, moon, and five peaks motif paired with stately royal court ambience.",
    story:
      "Established at the founding of the Joseon dynasty in 1392 in Hanyang (modern Seoul), the royal Bureau of Painting (Dohwaseo) trained generations of Korean court painters through strict state examinations, studio apprenticeships, and collaborative palace commissions. Rather than signing individual names on ceremonial royal works, these anonymous masters united refined mineral pigments—azurite blue, malachite green, vermilion, and gold—into a stately visual language representing cosmic order and benevolent rule.\n\nAmong all palace artworks, none was more sacred than 'Irworobongdo' (Painting of the Sun, Moon, and Five Peaks), the folding screen placed directly behind the king's throne and carried even on royal processions. Tradition held that the screen remained incomplete until the monarch took his seat at its center: flanked by the crimson sun and white moon of yin-yang balance, five eternal peaks, twin waterfalls, and red pines invoking heaven's blessing for enduring peace across the kingdom.",
    works: [
      {
        title: "Irworobongdo (Sun, Moon, and Five Peaks)",
        description:
          "The ceremonial throne screen pairing crimson sun, white moon, five sacred peaks, and surging waves in cosmic yin-yang harmony."
      },
      {
        title: "Shipjangsaengdo (Ten Symbols of Longevity)",
        description:
          "A radiant palace folding screen weaving deer, cranes, pines, turtles, and clouds into a luminous wish for enduring peace."
      },
      {
        title: "Uigwe Royal Procession Scrolls (Banchado)",
        description:
          "Meticulously painted documentary scrolls preserving the serene symmetry, robes, and ceremonial music of Joseon royal state events."
      }
    ]
  },
  {
    id: "JEONGSEON-INWANG",
    title: "Jeong Seon: Inwang Mountain After Rain",
    artist: "Jeong Seon",
    mood: "Rain-washed granite, geomungo ambience",
    musicNote: "Deep, resonant geomungo plucks and soft post-rain valley mist for grounded evening contemplation.",
    image: "./images/jeongseon-inwang.png",
    youtubeUrl: "https://www.youtube.com/watch?v=XaspU1pYalg",
    note: "Misty post-rain ridges of Inwangsan paired with deep geomungo resonance.",
    story:
      "Born in 1676 in Hanyang (Seoul) right beneath the rugged granite slopes of Mount Inwang, Jeong Seon—revered as Gyeomjae—came from a scholarly yangban family of modest means. Though he spent his youth copying traditional Chinese landscape manuals, journeys in his thirties to the dramatic spires of Mount Geumgang transformed his vision forever. Breaking from imagined foreign scenery, Jeong Seon pioneered 'jingyeong sansuhwa' (true-view landscape painting), using bold, confident ink strokes to portray Korea's real mountains, pines, and valleys with unmistakable local soul.\n\nIn 1751, at seventy-five years old, Jeong Seon painted his crowning masterpiece, 'Inwang Jesaekdo' (Clearing After Rain on Mount Inwang), capturing the wet granite cliffs towering right behind his lifelong neighborhood as luminous white mist lifts after a summer downpour. According to Korean art lore, he brushed the painting while praying for the recovery of his dearest friend, the aging poet Yi Byeong-yeon—turning familiar rain-washed stone and drifting cloud into an enduring monument to friendship.",
    works: [
      {
        title: "Clearing After Rain on Mount Inwang (Inwang Jesaekdo, 1751)",
        description:
          "Bold wet-ink granite boulders and drifting white valley mist portray Seoul's Mount Inwang right as a summer storm clears."
      },
      {
        title: "Complete View of Mount Geumgang (Geumgang Jeondo, 1734)",
        description:
          "A sweeping bird's-eye vision uniting sharp crystalline granite peaks and soft ink-dotted ridges into Korean true-view mastery."
      },
      {
        title: "Bagyeon Falls (Bagyeon Pokpo)",
        description:
          "A soaring white ribbon of water plunges between dark ink cliffs, balancing raw natural power with serene empty paper."
      }
    ]
  },
  {
    id: "ANGYEON-PEACH-BLOSSOM",
    title: "An Gyeon: Dream Journey to the Peach Blossom Land",
    artist: "An Gyeon",
    mood: "Dreamy valley, fine art ambience",
    musicNote: "Airy daegeum-like flute swells and soft pentatonic pads floating through a misty spring valley.",
    image: "./images/angyeon-peach-blossom.png",
    youtubeUrl: "https://www.youtube.com/watch?v=SSAYkfRGa7s",
    note: "Poetic ideal landscape inspired by An Gyeon's Mongyu Dowondo.",
    story:
      "Born in Jigok in Chungcheong Province during the formative decades of early Joseon, An Gyeon (known as Hyeondongja) rose through extraordinary talent to become the premier court painter of King Sejong's golden cultural era. Welcomed into the scholarly circle of Prince Anpyeong—the king's third son and an avid collector of classic paintings—An Gyeon closely studied revered Northern Song ink scrolls, particularly the misty, soaring mountain idioms of Guo Xi, yet synthesized them into a uniquely Korean balance of airy space, diagonal rhythm, and lyrical calm.\n\nIn the spring of 1447, Prince Anpyeong dreamed of wandering with a scholar friend through a mist-shrouded valley of blooming peach orchards inspired by Tao Yuanming's ancient fable of Peach Blossom Spring. Upon waking, he recounted every ridge and blossom to An Gyeon, who completed 'Mongyu Dowondo' in just three days—unfolding unusually from left to right so the viewer leaves jagged worldly cliffs behind to step gently into a glowing, timeless paradise.",
    works: [
      {
        title: "Dream Journey to the Peach Blossom Land (Mongyu Dowondo, 1447)",
        description:
          "An Gyeon's signed early-Joseon masterwork unfolding left to right from steep misty cliffs into a serene peach-blossom paradise."
      },
      {
        title: "Eight Views of the Xiao and Xiang Rivers (Sosang Palgyeongdo, An Gyeon school)",
        description:
          "Poetic ink-wash scenes of evening temple bells, autumn moonlight, and drifting sails shaped by An Gyeon's atmospheric legacy."
      },
      {
        title: "Landscapes of the Four Seasons (Sasi Palgyeongdo, attributed)",
        description:
          "Diagonal mountain vistas and airy empty skies tracing the quiet seasonal cadence of early Joseon literati painting."
      }
    ]
  },
  {
    id: "VANGOGH-STARRY-NOCTURNE",
    title: "Cinematic Ambient Starry Nocturne",
    artist: "Vincent van Gogh",
    mood: "Impasto skies, starlit rivers",
    musicNote: "Swirling warm piano arpeggios and luminous night-sky strings echoing starlight over the Rhône.",
    image: "./images/vangogh-starry-nocturne.png",
    youtubeUrl: "https://youtu.be/EWbB12hM1FM?si=pHI79co707e6ICHk",
    note: "Swirling impasto night sky and tranquil river reflections inspired by Vincent van Gogh.",
    story:
      "Born in 1853 in the quiet village of Groot-Zundert in the southern Netherlands to a Protestant minister's family, Vincent van Gogh walked a searching, winding path before finding his true voice—working first as a young art dealer in The Hague and London, then as a teacher, and briefly as a devoted lay missionary among coal miners in Belgium. Turning decisively to art at age twenty-seven with the unwavering love and support of his younger brother Theo, he taught himself drawing through raw earth tones in the Netherlands before moving to Paris in 1886, where Impressionist color and Japanese woodblock prints flooded his canvases with new light.\n\nSeeking southern sun in Arles and later convalescing at the quiet asylum of Saint-Rémy-de-Provence, Van Gogh fell deeply in love with the night sky—writing to Theo that 'it often seems to me that the night is much more alive and richly colored than the day.' Whether painting starlight trembling over the Rhône or rhythmic indigo currents spinning above dark cypress trees, he turned restless solitude into luminous, comforting wonder.",
    works: [
      {
        title: "The Starry Night (1889)",
        description:
          "Painted from his Saint-Rémy window, swirling cobalt currents and golden star halos dance above a quiet sleeping village and dark cypress."
      },
      {
        title: "Starry Night Over the Rhône (1888)",
        description:
          "Gaslight and starry constellations shimmer in long golden ripples across the dark river at Arles as two figures stroll the bank."
      },
      {
        title: "Café Terrace at Night (1888)",
        description:
          "Warm lantern amber illuminates a quiet Arles cobblestone square beneath a deep starry Provençal sky painted without a single drop of black."
      }
    ]
  }
];
