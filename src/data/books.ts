export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  series: "jack" | "grownups";
  cover: string;
  accent: string;
  tint: string;
  ages?: string;
  illustrator?: string;
  hook: string;
  summary: string[];
  features: string[];
  spreads: { src: string; alt: string }[];
  amazon?: string;
  productIds: number[];
};

export const books: Book[] = [
  {
    slug: "jacks-animal-day",
    title: "Jack's Animal Day",
    subtitle: "An Australian wildlife adventure",
    series: "jack",
    cover: "/images/cover-animal-day.webp",
    accent: "#7c8f1f",
    tint: "#eef3d6",
    ages: "2 to 7",
    illustrator: "Ricky Audi",
    hook: "Can you guess who the new neighbour is?",
    summary: [
      "Jack and his best friend Quoll are excited to discover that a new animal has moved in nearby. But who could it be?",
      "Join them on an adventure through the Australian bush as they meet some amazing native animals and collect clues along the way. With each new encounter, young readers can guess, predict and try to solve the mystery before Jack does.",
      "Full of Australian wildlife, gentle humour and interactive fun, Jack's Animal Day is a playful read aloud adventure for curious children aged 2 to 7.",
    ],
    features: [
      "Features a variety of Australian native animals",
      "Fun mystery encourages children to guess and predict",
      "Repetitive, engaging text perfect for reading aloud",
      "Builds vocabulary and introduces animal characteristics",
      "Encourages curiosity about Australian wildlife",
      "Colourful illustrations packed with animals to discover",
    ],
    spreads: [
      { src: "/images/animal-spread-2.webp", alt: "Jack and Quoll watch a flock of birds flying overhead" },
      { src: "/images/animal-spread-4.webp", alt: "Jack and Quoll laugh as Kookaburra tells them a joke" },
      { src: "/images/animal-spread-3.webp", alt: "Jack sits in a tree next to a kookaburra" },
      { src: "/images/animal-spread-1.webp", alt: "Jack and Quoll look up at a bird in the bush" },
    ],
    amazon: "https://mybook.to/jacksanimalday",
    productIds: [2085, 2087, 2089],
  },
  {
    slug: "jacks-noisy-day",
    title: "Jack's Noisy Day",
    subtitle: "A raucous romp through the alphabet",
    series: "jack",
    cover: "/images/cover-noisy-day.webp",
    accent: "#e2762d",
    tint: "#ddf1f4",
    ages: "0 to 7",
    illustrator: "Ricky Audi",
    hook: "From Ahem to Zap, every letter makes a noise.",
    summary: [
      "Jack's Noisy Day is an engaging and interactive children's book that takes readers on a lively romp through the alphabet.",
      "Follow Jack as he sets off on a noisy adventure, making uproarious sounds for every letter from A to Z. From Ahem! to Zap, each page is full of fun, keeping young readers hooked and getting them to join in.",
      "It started as a first birthday present for Jack. The idea came to Sarah on a walk with Jack in his pram, and by the end of the walk she had most of the letters figured out.",
    ],
    features: [
      "Ideal for story time sessions, classrooms and bedtime reads",
      "Vibrant illustrations that bring the alphabet to life",
      "Engaging storyline that encourages active participation",
      "Interactive sound effects for each letter of the alphabet",
      "Perfect for children aged 0 to 7",
    ],
    spreads: [
      { src: "/images/noisy-bang.webp", alt: "Bang! Jack builds a house" },
      { src: "/images/noisy-clap.webp", alt: "Clap clap! Jack watches a great show" },
      { src: "/images/noisy-jingle.webp", alt: "Jingle! Jack rings the doorbell" },
      { src: "/images/noisy-neigh.webp", alt: "Neigh! Jack practises his showjumping" },
      { src: "/images/noisy-fart.webp", alt: "Fart! Jack releases a bit of wind" },
    ],
    amazon: "https://mybook.to/jacksnoisyday",
    productIds: [227, 497, 516, 498, 235, 231, 229],
  },
  {
    slug: "jacks-train-day",
    title: "Jack's Train Day",
    subtitle: "An Australian railway adventure",
    series: "jack",
    cover: "/images/cover-train-day.webp",
    accent: "#2f8fcf",
    tint: "#e3f0f8",
    ages: "3 to 8",
    illustrator: "Ricky Audi",
    hook: "All aboard for an unforgettable Australian adventure!",
    summary: [
      "Jack really loves trains. Big trains, little trains, old trains, and solar powered ones too!",
      "Join Jack as he rides some of Australia's most iconic railways, from hanging his legs out the windows of Puffing Billy to spotting waterfalls on the Kuranda Scenic Railway and helping volunteers at the Atherton Herberton Historic Railway.",
      "Whether it's the click clack of the tracks or the thrill of a mini rail ride, Jack's Train Day is a joyful ride across the rails of Australia. Perfect for young adventurers and railway fans of all ages.",
    ],
    features: [
      "Real Australian railways, from Victoria to Far North Queensland",
      "A warm celebration of trains, travel and wonder",
      "A colouring and activity book to keep the fun going",
      "Written by a real railway volunteer",
    ],
    spreads: [
      { src: "/images/train-savannahlander.webp", alt: "Jack waves from the window of the Savannahlander" },
      { src: "/images/train-west-coast.webp", alt: "A steam train climbs through the West Coast Wilderness" },
    ],
    amazon: "https://mybook.to/Jackstrainday",
    productIds: [581, 576, 598, 600],
  },
  {
    slug: "everyday-magic",
    title: "Everyday Magic",
    subtitle: "A Little Fictions collection",
    series: "grownups",
    cover: "/images/cover-everyday-magic.webp",
    accent: "#b0527a",
    tint: "#f7e6ee",
    hook: "31 tiny stories, each exactly 100 words long.",
    summary: [
      "Everyday Magic brings together 31 flash fiction stories, each exactly 100 words long. Some are heartwarming, some humorous, some thought provoking, and some venture into fantasy, but all celebrate the beauty, hope and wonder found in everyday life.",
      "The book started as a simple challenge: write one 100 word story every day for a month. Some were written while the kettle boiled, others squeezed into nap times or late at night after Jack had gone to sleep.",
      "Inside you'll find the writing prompt behind every story and a short reflection after each piece. Read one with your morning coffee, another while you wait for an appointment, a few before bed.",
    ],
    features: [
      "31 stories, each exactly 100 words long",
      "Contemporary fiction, humour, fantasy and heartfelt moments",
      "The writing prompt that inspired every story",
      "Behind the scenes reflections after each piece",
    ],
    spreads: [],
    amazon: "https://mybook.to/everydaymagic",
    productIds: [1988, 1986],
  },
];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
