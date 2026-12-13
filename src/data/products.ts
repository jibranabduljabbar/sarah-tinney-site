export type Format = "Hardcover" | "Paperback" | "Digital PDF" | "Printable" | "Bookmarks";
export type Category = "picture-books" | "activity" | "digital" | "grownups";

export type Product = {
  id: number;
  slug: string;
  title: string;
  book: string;
  format: Format;
  category: Category[];
  /** prices in cents */
  aud: number;
  usd: number;
  image?: string;
  /** colours for products without a photo */
  swatch?: { bg: string; fg: string; icon: "puzzle" | "palette" | "bookmark" };
  blurb: string;
  digital: boolean;
  note?: string;
};

export const products: Product[] = [
  {
    id: 2085, slug: "jacks-animal-day-hardcover", title: "Jack's Animal Day", book: "jacks-animal-day", format: "Hardcover",
    category: ["picture-books"], aud: 2699, usd: 1800, image: "/images/product-2085.webp", digital: false,
    blurb: "Jack and his best friend Quoll set off through the Australian bush to meet the newest animal in the neighbourhood. There's just one problem: they have no idea who it is.",
  },
  {
    id: 2087, slug: "jacks-animal-day-paperback", title: "Jack's Animal Day", book: "jacks-animal-day", format: "Paperback",
    category: ["picture-books"], aud: 1699, usd: 1200, image: "/images/product-2087.webp", digital: false,
    blurb: "Jack and his best friend Quoll set off through the Australian bush to meet the newest animal in the neighbourhood. There's just one problem: they have no idea who it is.",
  },
  {
    id: 2089, slug: "jacks-animal-day-colouring-and-activity-book", title: "Jack's Animal Day Colouring and Activity Book", book: "jacks-animal-day", format: "Paperback",
    category: ["activity"], aud: 1199, usd: 800, image: "/images/product-2089.webp", digital: false,
    blurb: "Inspired by Jack's Animal Day, this colouring and activity book is packed with puzzles and creative activities that celebrate Australia's amazing native animals.",
  },
  {
    id: 1988, slug: "everyday-magic-hardcover", title: "Everyday Magic", book: "everyday-magic", format: "Hardcover",
    category: ["grownups"], aud: 2500, usd: 1700, image: "/images/product-1988.webp", digital: false,
    blurb: "31 flash fiction stories, each exactly 100 words long. Heartwarming, humorous, thought provoking and sometimes fantastical, all celebrating the wonder in everyday life.",
  },
  {
    id: 1986, slug: "everyday-magic-paperback", title: "Everyday Magic", book: "everyday-magic", format: "Paperback",
    category: ["grownups"], aud: 1400, usd: 1000, image: "/images/product-1986.webp", digital: false,
    blurb: "31 flash fiction stories, each exactly 100 words long. Heartwarming, humorous, thought provoking and sometimes fantastical, all celebrating the wonder in everyday life.",
  },
  {
    id: 227, slug: "jacks-noisy-day-hardcover", title: "Jack's Noisy Day", book: "jacks-noisy-day", format: "Hardcover",
    category: ["picture-books"], aud: 2699, usd: 1800, image: "/images/product-227.webp", digital: false,
    blurb: "Follow Jack on a noisy adventure, making uproarious sounds for every letter from A to Z. From Ahem! to Zap, each page is full of fun.",
    note: "Australian orders only. International readers can find the paperback on Amazon.",
  },
  {
    id: 497, slug: "jacks-noisy-day-paperback", title: "Jack's Noisy Day", book: "jacks-noisy-day", format: "Paperback",
    category: ["picture-books"], aud: 1699, usd: 1200, image: "/images/product-497.webp", digital: false,
    blurb: "Follow Jack on a noisy adventure, making uproarious sounds for every letter from A to Z. From Ahem! to Zap, each page is full of fun.",
  },
  {
    id: 516, slug: "jacks-noisy-day-colouring-and-activity-book", title: "Jack's Noisy Day Colouring and Activity Book", book: "jacks-noisy-day", format: "Paperback",
    category: ["activity"], aud: 1199, usd: 800, image: "/images/product-516.webp", digital: false,
    blurb: "Black and white illustrations from the original story to colour in, plus activities that reinforce alphabet learning and encourage creativity.",
  },
  {
    id: 498, slug: "jacks-noisy-day-colouring-and-activity-book-pdf", title: "Jack's Noisy Day Colouring and Activity Book", book: "jacks-noisy-day", format: "Digital PDF",
    category: ["activity", "digital"], aud: 499, usd: 400, image: "/images/product-498.webp", digital: true,
    blurb: "Print at home and colour in again and again. Illustrations from the original story plus alphabet activities.",
  },
  {
    id: 581, slug: "jacks-train-day-hardcover", title: "Jack's Train Day", book: "jacks-train-day", format: "Hardcover",
    category: ["picture-books"], aud: 2699, usd: 1800, image: "/images/product-581.webp", digital: false,
    blurb: "Join Jack on a joyful adventure on some of Australia's most iconic railways.",
  },
  {
    id: 576, slug: "jacks-train-day-paperback", title: "Jack's Train Day", book: "jacks-train-day", format: "Paperback",
    category: ["picture-books"], aud: 1699, usd: 1200, image: "/images/product-576.webp", digital: false,
    blurb: "Join Jack on a joyful adventure on some of Australia's most iconic railways.",
  },
  {
    id: 598, slug: "jacks-train-day-colouring-and-activity-book", title: "Jack's Train Day Colouring and Activity Book", book: "jacks-train-day", format: "Paperback",
    category: ["activity"], aud: 1199, usd: 800, image: "/images/product-598.webp", digital: false,
    blurb: "After reading Jack's Train Day, kids can colour in their own railways and do a range of fun railway activities.",
  },
  {
    id: 600, slug: "jacks-train-day-colouring-and-activity-book-pdf", title: "Jack's Train Day Colouring and Activity Book", book: "jacks-train-day", format: "Digital PDF",
    category: ["activity", "digital"], aud: 499, usd: 400, image: "/images/product-600.webp", digital: true,
    blurb: "Colour in the railways and complete a range of railway activities. Print as many copies as you like.",
  },
  {
    id: 235, slug: "learn-the-alphabet-with-jack", title: "Learn the Alphabet with Jack", book: "jacks-noisy-day", format: "Digital PDF",
    category: ["activity", "digital"], aud: 499, usd: 400, digital: true,
    swatch: { bg: "#ffe2c7", fg: "#c4561a", icon: "puzzle" },
    blurb: "An interactive alphabet quiz that uses the illustrations from Jack's Noisy Day. Perfect for ages 3 to 7.",
  },
  {
    id: 231, slug: "create-your-own-alphabet-book", title: "Create Your Own Alphabet Book", book: "jacks-noisy-day", format: "Printable",
    category: ["activity", "digital"], aud: 499, usd: 400, digital: true,
    swatch: { bg: "#d6f1ef", fg: "#0f7c78", icon: "palette" },
    blurb: "A printable PDF for ages 3 to 7. Children draw, colour and fill in their own ABC of sounds, with a page of suggestions to get them started.",
  },
  {
    id: 229, slug: "jacks-noisy-day-bookmarks", title: "Jack's Noisy Day Bookmarks", book: "jacks-noisy-day", format: "Bookmarks",
    category: ["activity", "digital"], aud: 99, usd: 100, digital: true,
    swatch: { bg: "#e8e2fb", fg: "#5a46b8", icon: "bookmark" },
    blurb: "A set of 27 printable bookmarks based on the illustrations in Jack's Noisy Day.",
  },
];

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "picture-books", label: "Picture books" },
  { id: "activity", label: "Colouring and activities" },
  { id: "digital", label: "Instant downloads" },
  { id: "grownups", label: "For grown ups" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: number) => products.find((p) => p.id === id);
