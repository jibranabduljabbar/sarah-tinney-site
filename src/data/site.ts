export const site = {
  name: "Sarah Tinney",
  tagline: "Award winning children's book author",
  email: "hello@sarahtinney.com.au",
  postal: ["PO Box 160", "Malanda QLD 4885", "Australia"],
  location: "Far North Queensland, Australia",
  url: "https://sarahtinney.com.au",
  socials: {
    facebook: "https://www.facebook.com/sarahtinneyauthor",
    instagram: "https://www.instagram.com/sarahtinney_author/",
    pinterest: "https://au.pinterest.com/sarahtinney_author",
    goodreads: "https://www.goodreads.com/author/show/49318528.Sarah_Tinney",
    amazon: "https://mybook.to/jacksnoisyday",
  },
  elsewhere: [
    {
      name: "Saz's 5 Stars",
      where: "Substack",
      href: "https://sazfivestars.substack.com/",
      text: "Every week I publish an article on Substack about a topic that takes my fancy. It is not all related to children's books, but it is hopefully all entertaining!",
    },
    {
      name: "Little Fictions",
      where: "Substack",
      href: "https://sarahtinney.substack.com/",
      text: "Flash fiction, short stories and the thinking behind them, sent straight to your inbox.",
    },
    {
      name: "Catlady Saz Designs",
      where: "Etsy",
      href: "https://catladysazdesigns.etsy.com",
      text: "Habit trackers, journals and team building resources for healthcare teams, plus a growing range of gifts for health professionals.",
    },
    {
      name: "Benable",
      where: "Recommendations",
      href: "https://benable.com/catladysazdesigns",
      text: "Collections of things I recommend: electric vehicles, places to eat, children's resources, pharmacist resources and many more.",
    },
  ],
  links: {
    nightFever: "https://rebrand.ly/night-web",
    branchingTales: "https://rebrand.ly/branch-web",
    allStories: "https://rebrand.ly/gumroad-web",
    substack: "https://sarahtinney.substack.com/",
    substackSubscribe: "https://sarahtinney.substack.com/subscribe",
  },
};

export type Award = { name: string; detail: string; image: string; year: string };

export const awards: Award[] = [
  { name: "Firebird Book Awards", detail: "Winner, Best for Reading Aloud", year: "2024", image: "/images/award-firebird.webp" },
  { name: "Moonbeam Children's Book Awards", detail: "Bronze, Learning Order", year: "2024", image: "/images/award-moonbeam.webp" },
  { name: "Story Monsters Approved", detail: "Picture Books Fiction", year: "2024", image: "/images/award-story-monsters.webp" },
  { name: "Royal Dragonfly Book Awards", detail: "Honorable Mention, Picture Books 5 and Under", year: "2024", image: "/images/award-royal-dragonfly.webp" },
  { name: "Book Excellence Awards", detail: "Finalist, Picture Book, Preschool", year: "2024", image: "/images/award-book-excellence.webp" },
  { name: "Readers' Favorite", detail: "Five Stars", year: "2024", image: "/images/award-readers-favorite.webp" },
];

export type Review = { source: string; text: string; href?: string };

export const noisyReviews: Review[] = [
  {
    source: "Amazon",
    text: "A delightful children's book that captivates young readers with its vibrant illustrations and clever use of the alphabet. The book's short length is perfect for keeping the attention of smaller children, making it an enjoyable read for both kids and parents alike.",
  },
  {
    source: "Goodreads",
    text: "This is a fun book to read with a toddler. From J for the Jingle of a doorbell to the V for the Vroom of a race car. The illustrations are colorful and expressive and I think this book is perfect for bedtime or even a preschool story time.",
    href: "https://www.goodreads.com/author/show/49318528.Sarah_Tinney",
  },
  {
    source: "Readers' Favorite",
    text: "An entertaining and fun filled children's book that aims to present the alphabet in the most entertaining way possible. The story follows the journey of Jack's actions and all his crazy, noisy, and playful sequences connected to every letter of the alphabet.",
  },
];
