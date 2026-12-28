/* ==========================================================================
   RAINBOW PENCIL PRESS: all the content of the website lives in this file.

   ADD A NEW BOOK
   1. Easiest: run   python tools/add_book.py ... --write   (see README.md).
      It makes the cover + preview images and inserts a new entry below.
   2. By hand: copy one of the book entries below, paste it above the
      "NEW BOOKS" marker and change the values.

   Fields of a book
     id          short name, also the QR review folder (e.g. "tikko-italy")
     category    one of the category ids below: "tikko", "feelings", "coloring", "adults"
     number      number inside its series (books are sorted by it)
     asin        Amazon ASIN of the PAPERBACK. Leave "" while the book is not live yet:
                 the site then shows "Coming soon" instead of "Buy on Amazon".
     ebook       Amazon ASIN of the Kindle eBook (optional). Adds a "Kindle eBook" button.
     cover       image in assets/covers/  (leave "" for a drawn placeholder).
                 A full https:// image URL also works.
     previews    images for the "Look inside" gallery (can be [])
     added       date the book went live (a "New" badge shows for a few weeks)
     review      folder of the QR review page (e.g. "tikko-italy/")
   ========================================================================== */

window.RPP = {

  site: {
    name: "Rainbow Pencil Press",
    url: "https://rainbowpencilpress.github.io/",
    defaultStore: "us",   // us, uk, de, fr, it, es, nl, ca, au, ie
    newForDays: 45        // how long the "New" badge stays after `added`
  },

  /* ---------------- Series / categories ----------------
     A category without books is hidden automatically.
     To add one (e.g. calendars), copy a block and give it a new id. */
  categories: [
    {
      id: "tikko",
      name: "Adventures Around the World",
      short: "Adventures",
      series: "Tikko’s World Adventures",
      color: "#13838C",
      tint: "#E2F4F5",
      ages: "3–7",
      scene: "assets/scenes/tikko.webp",
      sceneAlt: "Tikko the penguin and Zoe the little owl walking toward the Acropolis in Athens",
      mascot: "assets/characters/tikko-wave.webp",
      blurb: "Tikko the explorer penguin visits a new country in every book, makes a new friend and discovers how wonderful the world is.",
      inside: [
        "Short, simple sentences for early readers",
        "Fun facts about each country at the end",
        "Tikko’s passport, with a new stamp in every book"
      ]
    },
    {
      id: "feelings",
      name: "Feelings & Empathy",
      short: "Feelings & empathy",
      series: "Pimmo’s Big Feelings",
      color: "#C4473B",
      tint: "#FFF0E6",
      ages: "3–6",
      scene: "assets/scenes/feelings.webp",
      sceneAlt: "Pimmo the hedgehog and his friends building a tall tower of autumn leaves",
      mascot: "assets/characters/pimmo.webp",
      blurb: "Gentle stories that help children name big feelings, calm their bodies and understand how others feel. Starring Pimmo the hedgehog and his friends in Maple Hollow.",
      inside: [
        "One big feeling in every book",
        "A calming trick little ones can use every day",
        "Talk-about-it questions for grown-ups"
      ]
    },
    {
      id: "coloring",
      name: "Coloring & Activities",
      short: "Coloring & activities",
      series: "",
      color: "#7A4FC2",
      tint: "#F1EBFC",
      ages: "4–6",
      scene: "assets/scenes/coloring.webp",
      sceneAlt: "A coloring page with a big letter C and a cute cat",
      mascot: "",
      blurb: "Big, bold, simple pictures for little hands. Children learn their letters and lots of new words with friendly dinosaurs and animals, or color a whole Christmas full of Santa, elves and reindeer.",
      inside: [
        "Thick outlines that are easy to color",
        "Single-sided pages, so markers don’t bleed through",
        "Bonus pages: Test Your Colors and a Coloring Champion certificate"
      ]
    },
    {
      id: "adults",
      name: "Puzzles for Adults",
      short: "For adults",
      series: "",
      color: "#1F5668",
      tint: "#FFF3DA",
      ages: "",
      scene: "assets/scenes/train-tracks-adults.webp",
      sceneAlt: "A vintage train curving through coral and golden fields",
      mascot: "",
      blurb: "Logic puzzles made for adults, for quiet hours with a pencil.",
      inside: [
        "Easy to Expert",
        "A hint for every puzzle",
        "Full solutions at the back"
      ]
    }
  ],

  /* ---------------- Books ---------------- */
  books: [
    {
      id: "tikko-greece",
      title: "Tikko and the Little Owl",
      subtitle: "An Adventure in Greece",
      category: "tikko",
      number: 1,
      asin: "B0HR5ZQFG5",
      ebook: "B0HRVZSH8W",
      cover: "assets/covers/tikko-greece.webp",
      previews: [
        "assets/previews/tikko-greece-1.webp",
        "assets/previews/tikko-greece-2.webp",
        "assets/previews/tikko-greece-3.webp",
        "assets/previews/tikko-greece-4.webp"
      ],
      ages: "3–7",
      pages: 30,
      size: "8.5 × 8.5 in paperback",
      added: "2026-11-08",
      description: "Tikko the little explorer penguin is visiting sunny Greece! When a storm blows a baby owl far from home, Tikko has a plan. Penguins can’t fly, and Zoe can’t fly yet, but together they can sail, walk and climb all the way to the Acropolis. A warm early-reader adventure about friendship, courage and the wonders of Greece.",
      highlights: [
        "From the white houses of the islands to the Acropolis in Athens",
        "Fun facts about Greece at the end of the book",
        "Tikko’s passport page with the Greece stamp",
        "Short, simple sentences for early readers"
      ],
      review: "tikko-greece/"
    },
    {
      id: "tikko-italy",
      title: "Tikko and the Leaning Tower",
      subtitle: "An Adventure in Italy",
      category: "tikko",
      number: 2,
      asin: "B0HRVSM622",
      cover: "https://m.media-amazon.com/images/I/61vDU-ednnL._SL1000_.jpg",
      previews: [],
      ages: "3–7",
      pages: 30,
      size: "8.5 × 8.5 in paperback",
      added: "2026-11-16",
      description: "Tikko the little explorer penguin is in Italy, and everything looks wrong! A tower that leans? Streets made of water? A giant building full of holes? Luckily, his new friend Gino the pigeon is there to show him that some things are perfect just the way they are. A funny, warm story about curiosity, friendship and seeing the beauty in things just as they are.",
      highlights: [
        "From the Leaning Tower of Pisa to the canals of Venice and the Colosseum in Rome",
        "Make pizza Margherita in Naples (and catch the dough!)",
        "Two Italian words to learn: Ciao and Grazie",
        "5 fun facts about Italy and Tikko’s passport page"
      ],
      review: "tikko-italy/"
    },
    {
      id: "pimmo1",
      title: "Pimmo and the Prickly Mad",
      subtitle: "A Story About Anger",
      category: "feelings",
      number: 1,
      asin: "B0HR6C38HX",
      ebook: "B0HRVLGP3Z",
      cover: "assets/covers/pimmo1.webp",
      previews: [
        "assets/previews/pimmo1-1.webp",
        "assets/previews/pimmo1-2.webp",
        "assets/previews/pimmo1-3.webp",
        "assets/previews/pimmo1-4.webp"
      ],
      ages: "3–6",
      pages: 28,
      size: "8.5 × 8.5 in paperback",
      added: "2026-11-08",
      description: "Pimmo is building the tallest leaf tower in Maple Hollow, until… BUMP! When his tower falls down, Pimmo feels so mad that his spikes go POP! With help from Grandma Owl and his calm pebble, Pimmo learns that it’s okay to feel mad, and how to help his body feel calm again. A gentle story about anger, with a simple breathing trick little ones can use every day.",
      highlights: [
        "Shows that feeling mad is okay, and what to do with it",
        "Pimmo’s calm breath: smell the flower, blow the candle",
        "Let’s talk about it questions for grown-ups",
        "A “How do you feel today?” page"
      ],
      review: "pimmo1/"
    },
    {
      id: "pimmo2",
      title: "Pimmo and the Torn Kite",
      subtitle: "A Story About Accidents and Forgiving",
      category: "feelings",
      number: 2,
      asin: "B0HRVMYQS8",
      cover: "https://m.media-amazon.com/images/I/61IXEHGn-FL._SL1000_.jpg",
      previews: [],
      ages: "3–6",
      pages: 28,
      size: "8.5 × 8.5 in paperback",
      added: "2026-11-16",
      description: "It’s a windy day in Maple Hollow, and Pimmo’s brand-new kite is flying high… until Kiki swoops too close and RRRIP! Pimmo feels mad. But when he sees how sorry Kiki is, he takes out his calm pebble, breathes slowly and finds two very kind words: “It’s okay.” Then, with a little help from Grandma Owl, the two friends fix the kite together. A gentle story about accidents, forgiving and fixing things together.",
      highlights: [
        "The difference between an accident and doing something on purpose",
        "Pimmo’s calm breath: smell the flower, blow the candle",
        "Let’s talk about it questions and a kind-words practice",
        "A “How do you feel today?” page"
      ],
      review: "pimmo2/"
    },
    {
      id: "dino",
      title: "Dinosaur ABC Coloring Book",
      subtitle: "Learn the Alphabet A to Z with Cute Dinosaurs",
      category: "coloring",
      number: 1,
      asin: "B0HQRBFYRC",
      cover: "assets/covers/dino.webp",
      previews: [
        "assets/previews/dino-1.webp",
        "assets/previews/dino-2.webp",
        "assets/previews/dino-3.webp",
        "assets/previews/dino-4.webp"
      ],
      ages: "4–6",
      pages: 92,
      size: "8.5 × 11 in paperback",
      added: "2026-11-05",
      description: "Learn the ABCs with friendly dinosaurs! Every letter from A to Z has its own page with a big bubble letter and a cute dinosaur to color, from Ankylosaurus to Zuniceratops, with 14 bonus prehistoric friends at the end.",
      highlights: [
        "26 letter pages from A to Z",
        "14 bonus prehistoric friends",
        "The name of every dinosaur to learn while coloring",
        "Big, bold, simple designs for little hands",
        "Single-sided pages to prevent bleed-through"
      ],
      review: "dino/"
    },
    {
      id: "animal-abc",
      title: "Animal ABC Coloring Book",
      subtitle: "Learn the Alphabet A to Z with Cute Animals",
      category: "coloring",
      number: 2,
      asin: "B0HSRS7V6V",
      cover: "assets/covers/animal-abc.webp",
      previews: [
        "assets/previews/animal-abc-1.webp",
        "assets/previews/animal-abc-2.webp",
        "assets/previews/animal-abc-3.webp",
        "assets/previews/animal-abc-4.webp"
      ],
      ages: "4–6",
      pages: 92,
      size: "8.5 × 11 in paperback",
      added: "2026-11-23",
      description: "Learn the ABCs with friendly animals! From Alligator to Zebra, every letter has its own page with a big bubble letter and a cute animal to color, plus 14 bonus animal friends like a panda, an octopus and a koala.",
      highlights: [
        "26 letter pages from A to Z",
        "14 bonus animal friends",
        "The name of every animal to learn while coloring",
        "Big, bold, simple designs for little hands",
        "Single-sided pages to prevent bleed-through"
      ],
      review: "animal-abc/"
    },

    {
      id: "christmas-coloring",
      title: "Christmas Coloring Book for Kids",
      subtitle: "50 Festive Designs with Santa, Elves, Reindeer and Gingerbread Friends",
      category: "coloring",
      number: 3,
      asin: "B0HSNYFRVK",
      cover: "assets/covers/christmas-coloring.webp",
      previews: [
        "assets/previews/christmas-coloring-1.webp",
        "assets/previews/christmas-coloring-2.webp",
        "assets/previews/christmas-coloring-3.webp",
        "assets/previews/christmas-coloring-4.webp"
      ],
      ages: "4–6",
      pages: 120,
      size: "8.5 × 11 in paperback",
      added: "2026-11-24",
      description: "50 festive pages to color this Christmas! Santa Claus with his big sack of toys, busy elves in their workshop, friendly reindeer, gingerbread friends and sweet treats, and cozy holiday scenes, in 5 themed sections.",
      highlights: [
        "50 Christmas designs in 5 themes: Santa, elves, reindeer, gingerbread and sweets, Merry Christmas",
        "Big, bold, simple designs for little hands",
        "Single-sided pages to prevent bleed-through",
        "A Test Your Colors page and a Coloring Champion certificate"
      ],
      review: "christmas-coloring/"
    },

    {
      id: "winter-coloring",
      title: "Winter Coloring Book for Kids",
      subtitle: "50 Cozy Designs with Snowmen, Penguins, Polar Bears and Hot Cocoa",
      category: "coloring",
      number: 4,
      asin: "B0HTC686GG",
      cover: "assets/covers/winter-coloring.webp",
      previews: [
        "assets/previews/winter-coloring-1.webp",
        "assets/previews/winter-coloring-2.webp",
        "assets/previews/winter-coloring-3.webp",
        "assets/previews/winter-coloring-4.webp"
      ],
      ages: "4–6",
      pages: 120,
      size: "8.5 × 11 in paperback",
      added: "2026-11-30",
      description: "50 cozy winter pages to color, from December to February! Snowmen, penguin pals, polar bears and arctic friends, snow day fun with sleds and skates, and warm mugs of hot cocoa, in 5 themed sections.",
      highlights: [
        "50 winter designs in 5 themes: snowmen, penguins, polar bears and arctic friends, snow day fun, cozy winter",
        "No holidays inside, so it fits the whole winter season",
        "Big, bold, simple designs on single-sided pages",
        "A Test Your Colors page and a Coloring Champion certificate"
      ],
      review: "winter-coloring/"
    },

    {
      id: "valentines-coloring",
      title: "Valentine's Day Coloring Book for Kids",
      subtitle: "50 Sweet Designs with Cute Animals and Hearts",
      category: "coloring",
      number: 5,
      asin: "B0HTF11RDT",
      cover: "assets/covers/valentines-coloring.webp",
      previews: [
        "assets/previews/valentines-coloring-1.webp",
        "assets/previews/valentines-coloring-2.webp",
        "assets/previews/valentines-coloring-3.webp",
        "assets/previews/valentines-coloring-4.webp"
      ],
      ages: "4–6",
      pages: 120,
      size: "8.5 × 11 in paperback",
      added: "2026-12-01",
      description: "50 sweet pages to color for Valentine's Day! Cuddly animal friends hugging big hearts, heart balloons in the sky, yummy sweet treats, ocean friends and happy Valentine surprises, in 5 themed sections. A lovely classroom Valentine's gift.",
      highlights: [
        "50 Valentine's designs in 5 themes: cuddly friends, love is in the air, sweet treats, ocean hugs, happy Valentine's Day",
        "All about friendship and kindness, a great classroom gift",
        "Big, bold, simple designs on single-sided pages",
        "A Test Your Colors page and a Coloring Champion certificate"
      ],
      review: "valentines-coloring/"
    },
    {
      id: "100th-day",
      title: "100th Day of School Activity Book for Kids",
      subtitle: "Counting to 100, Number Tracing, Mazes, Word Search, Dot-to-Dot and Coloring",
      category: "coloring",
      number: 6,
      asin: "B0HV5657DP",
      cover: "assets/covers/100th-day.webp",
      previews: [
        "assets/previews/100th-day-1.webp",
        "assets/previews/100th-day-2.webp",
        "assets/previews/100th-day-3.webp",
        "assets/previews/100th-day-4.webp"
      ],
      ages: "5–7",
      pages: 100,
      size: "8.5 × 11 in paperback",
      added: "2026-12-08",
      description: "Celebrate 100 days of learning! Count to 100, trace the numbers from 1 to 100, solve mazes, word searches and dot-to-dots, write and draw, make a 100th Day crown and glasses, and color 10 party pages with cute animal friends. For kindergarten and 1st grade, with an answer key for grown-ups.",
      highlights: [
        "Count to 100 with charts, ten-frames and counting by 2s, 5s and 10s",
        "10 mazes, 6 dot-to-dots and 4 word searches",
        "Make a 100th Day crown and glasses",
        "10 coloring pages, a 100 Days Smarter certificate and an answer key"
      ],
      review: "100th-day/"
    },
    {
      id: "valentines-seek-find",
      title: "Valentine's Day Seek and Find Activity Book for Kids",
      subtitle: "Can You Find It? Search and Find Games, Shadow Matching, Counting and Odd One Out Puzzles - Ages 3-6",
      category: "coloring",
      number: 7,
      asin: "B0HW33C8NH",
      cover: "assets/covers/valentines-seek-find.webp",
      previews: [
        "assets/previews/valentines-seek-find-1.webp",
        "assets/previews/valentines-seek-find-2.webp",
        "assets/previews/valentines-seek-find-3.webp",
        "assets/previews/valentines-seek-find-4.webp"
      ],
      ages: "3–6",
      pages: 40,
      size: "8.5 × 11 in paperback, full color",
      added: "2026-12-05",
      description: "Hearts, hugs and hide-and-seek fun! Little kids hunt for cute Valentine's friends and treats on 12 Can You Find? pages from easy to tricky, then play letter hunts, counting, shadow matching and odd-one-out games, plus a bonus color-and-cut Valentine craft. Printed in full color, with answer pages for grown-ups.",
      highlights: [
        "12 Can You Find? pages, from easy to tricky",
        "Letter hunts, counting, shadow matching and odd-one-out games",
        "A Super Seeker! certificate and a bonus color-and-cut craft",
        "Printed in full color, with answer pages for grown-ups"
      ],
      review: "valentines-seek-find/"
    },
    {
      id: "dino-123",
      title: "Dino 123 Counting & Coloring Book",
      subtitle: "Count, Trace and Color Numbers 1 to 20 with Cute Dinosaurs - For Kids Ages 3-6",
      category: "coloring",
      number: 8,
      asin: "B0HW3CF1KH",
      cover: "assets/covers/dino-123.webp",
      previews: [
        "assets/previews/dino-123-1.webp",
        "assets/previews/dino-123-2.webp",
        "assets/previews/dino-123-3.webp",
        "assets/previews/dino-123-4.webp"
      ],
      ages: "3–6",
      pages: 92,
      size: "8.5 × 11 in paperback",
      added: "2026-12-14",
      description: "Count from 1 to 20 with friendly dinosaurs! Every number gets a big bubble number page with a cute dinosaur to color, and a count-and-color page with exactly that many pictures, from 1 big volcano to 20 little fish. Then kids trace the number and the number word.",
      highlights: [
        "A big number page for every number from 1 to 20",
        "Count and color pages with 1 to 20 cute pictures",
        "Trace every number and number word",
        "Big, bold, simple designs for little hands",
        "Single-sided pages to prevent bleed-through"
      ],
      review: "dino-123/"
    },
    {
      id: "christmas-seek-find",
      title: "Christmas Seek and Find Activity Book for Kids",
      subtitle: "Can You Find It? Search and Find Games, Shadow Matching, Counting and Odd One Out Puzzles - Ages 3-6",
      category: "coloring",
      number: 9,
      asin: "B0HW3RRP45",
      cover: "assets/covers/christmas-seek-find.webp",
      previews: [
        "assets/previews/christmas-seek-find-1.webp",
        "assets/previews/christmas-seek-find-2.webp",
        "assets/previews/christmas-seek-find-3.webp",
        "assets/previews/christmas-seek-find-4.webp"
      ],
      ages: "3–6",
      pages: 40,
      size: "8.5 × 11 in paperback, full color",
      added: "2026-12-14",
      description: "Presents, snowflakes and hide-and-seek fun! Little kids hunt for Santa, snowmen, reindeer, penguins and presents on 12 Can You Find? pages from easy to tricky, then play letter hunts, counting, shadow matching and odd-one-out games, plus a bonus color-and-cut Christmas craft. Printed in full color, with answer pages for grown-ups.",
      highlights: [
        "12 Can You Find? pages, from easy to tricky",
        "Letter hunts, counting, shadow matching and odd-one-out games",
        "A Super Seeker! certificate and a bonus color-and-cut craft",
        "Printed in full color, with answer pages for grown-ups"
      ],
      review: "christmas-seek-find/"
    },
    {
      id: "train-tracks-adults",
      title: "Train Track Puzzle Book for Adults",
      subtitle: "200 Logic Puzzles in 4 Styles, Easy to Expert: Routes, Loops, Station Stops and Double Lines, with Hints and Full Solutions",
      category: "adults",
      number: 1,
      asin: "B0HXY9QXNR",
      cover: "assets/covers/train-tracks-adults.webp",
      previews: [
        "assets/previews/train-tracks-adults-1.webp",
        "assets/previews/train-tracks-adults-2.webp",
        "assets/previews/train-tracks-adults-3.webp",
        "assets/previews/train-tracks-adults-4.webp"
      ],
      ages: "",
      pages: 138,
      size: "6 × 9 in paperback",
      added: "2026-12-27",
      description: "Read the numbers, find the logic and lay the track, square by square. This book holds 200 Train Track puzzles for adults in four styles: a route from A to B, a closed loop, a line that calls at numbered stations, and two lines at once. Each style starts gently and climbs to Expert.",
      highlights: [
        "200 logic puzzles in four styles, on 6 x 6, 8 x 8 and 10 x 10 grids",
        "A hint for every puzzle, in its own section",
        "One solution each, found by logic alone",
        "No more than two puzzles on a page, with space for notes",
        "Full solutions at the back"
      ],
      review: "train-tracks-adults/"
    },
    {
      id: "dino-letter-tracing",
      title: "Dinosaur Letter Tracing Workbook",
      subtitle: "Trace and Write the ABCs with Cute Dinosaurs - Uppercase and Lowercase Letters, Pre-Writing Lines and Dino Words - For Kids Ages 3-5",
      category: "coloring",
      number: 11,
      asin: "B0HY45GPNK",
      cover: "assets/covers/dino-letter-tracing.webp",
      previews: [
        "assets/previews/dino-letter-tracing-1.webp",
        "assets/previews/dino-letter-tracing-2.webp",
        "assets/previews/dino-letter-tracing-3.webp",
        "assets/previews/dino-letter-tracing-4.webp"
      ],
      ages: "3–5",
      pages: 102,
      size: "8.5 × 11 in paperback",
      added: "2026-12-28",
      description: "Learn to write the ABCs with friendly dinosaurs! Warm-up lines get little hands ready, then every letter from A to Z gets a big uppercase page and a lowercase page with numbered arrows, a cute dinosaur or picture word to color, and clear writing lines. Dino egg hunts, letter paths and review games make practice fun.",
      highlights: [
        "Uppercase and lowercase letters from A to Z, with numbered arrows",
        "Pre-writing warm-ups: straight, slanted, zigzag and wavy lines, loops and circles",
        "26 cute dinosaurs and picture words to color",
        "Dino egg hunts, letter paths, letter matching and missing-letter games",
        "A Super Writer! certificate at the end"
      ],
      review: "dino-letter-tracing/"
    },
    {
      id: "monster-truck-coloring",
      title: "Monster Truck Coloring Book for Kids",
      subtitle: "50 Big, Bold Designs with Huge Wheels, Jumps and Mud",
      category: "coloring",
      number: 13,
      asin: "B0HY42YL24",
      cover: "assets/covers/monster-truck-coloring.webp",
      previews: [
        "assets/previews/monster-truck-coloring-1.webp",
        "assets/previews/monster-truck-coloring-2.webp",
        "assets/previews/monster-truck-coloring-3.webp",
        "assets/previews/monster-truck-coloring-4.webp"
      ],
      ages: "4–8",
      pages: 120,
      size: "8.5 × 11 in paperback",
      added: "2026-12-28",
      description: "50 big pages full of monster truck action! Giant trucks flying off ramps, doing wheelies and backflips, splashing through mud, climbing dunes and snowy hills, big-wheel helpers like a fire truck and a tow truck, and the big monster truck show, in 5 themed sections.",
      highlights: [
        "50 monster truck designs in 5 themes: big wheels, jumps and stunts, off-road adventures, big-wheel helpers, monster truck show",
        "Only made-up trucks: no brands, no characters, no scary stuff",
        "Big, bold, simple designs on single-sided pages",
        "A Test Your Colors page and a Coloring Champion certificate"
      ],
      review: "monster-truck-coloring/"
    },
    /* NEW BOOKS: tools/add_book.py inserts new entries here */
  ],

  /* ---------------- Characters ----------------
     `world` must be a category id. Images live in assets/characters/. */
  characters: [
    {
      world: "tikko",
      name: "Tikko & Zoe",
      image: "assets/characters/tikko-zoe.webp",
      color: "#BFE6E8",
      text: "Tikko is a little penguin who loves to explore the world. In his backpack he keeps a map and a little red flag. In Greece he meets Zoe, a little owl who can’t fly yet."
    },
    {
      world: "feelings",
      name: "Pimmo",
      image: "assets/characters/pimmo.webp",
      color: "#FFD3C4",
      text: "A little hedgehog with a big heart. When Pimmo has a big feeling, his spikes pop up! In his pocket he keeps a smooth calm pebble from Grandma Owl."
    },
    {
      world: "feelings",
      name: "Grandma Owl",
      image: "assets/characters/grandma-owl.webp",
      color: "#E4D8F5",
      text: "Wise and gentle. She always knows how to help a prickly friend feel calm again."
    },
    {
      world: "feelings",
      name: "Bella",
      image: "assets/characters/bella.webp",
      color: "#C9EFE3",
      text: "A bouncy bunny and one of Pimmo’s best friends."
    },
    {
      world: "feelings",
      name: "Kiki",
      image: "assets/characters/kiki.webp",
      color: "#FFF0B3",
      text: "A tiny chick who loves to flutter about."
    },
    {
      world: "feelings",
      name: "Milo",
      image: "assets/characters/milo.webp",
      color: "#D6E9CF",
      text: "A shy little mole in a cozy green hat."
    },
    {
      world: "feelings",
      name: "Pimmo’s family",
      image: "assets/characters/family.webp",
      image2: "assets/characters/dad.webp",
      color: "#F3E3CF",
      text: "Mom, Dad and the baby of the family."
    }
  ]
};
