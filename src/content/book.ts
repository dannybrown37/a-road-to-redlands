import type { ImageMetadata } from 'astro';

/*
 * Every word and link on the site lives here.
 * Lines marked PLACEHOLDER are invented stand-ins: replace each one, then delete its marker.
 * `just placeholders` lists what is left.
 */

export interface Quote {
  text: string;
  source: string;
}

export interface BuyLink {
  label: string;
  note: string;
  href: string;
}

export interface Book {
  siteUrl: string;
  titleLines: [string, string];
  author: string;
  tagline: string;
  description: string;
  cover: ImageMetadata | null;
  blurb: { lead: string; paragraphs: string[] };
  excerpt: { heading: string; paragraphs: string[] };
  praise: Quote[];
  bio: string[];
  portrait: ImageMetadata | null;
  buyIntro: string;
  buyLinks: BuyLink[];
}

export const book: Book = {
  siteUrl: 'https://dannybrown37.github.io', // PLACEHOLDER: final domain, no trailing slash

  titleLines: ['A Road to', 'Redlands'],
  author: 'Author Name', // PLACEHOLDER
  tagline: 'Every road out of the valley is also a road back in.', // PLACEHOLDER
  description: 'A Road to Redlands, a book by Author Name. Read the opening pages and find out where to buy a copy.', // PLACEHOLDER: search and share text, about 150 characters

  // PLACEHOLDER: import a 2:3 image from src/assets and set it here; null draws the stand-in cover
  cover: null,

  blurb: {
    lead: 'There is an hour, late in the day, when the groves go gold and the road ahead looks like the only one there ever was.', // PLACEHOLDER
    paragraphs: [
      'A long drive east. A car that should not have made it past the county line. A town at the foot of the mountains, still ringed with orange trees, where somebody has left a porch light on.', // PLACEHOLDER
      'A Road to Redlands is about the distance between the place you come from and the place you mean when you say home, and about what a person picks up, and puts down, along the way.', // PLACEHOLDER
    ],
  },

  excerpt: {
    heading: 'From the opening pages',
    paragraphs: [
      'The road came down out of the pass in the last hour of light, and the whole valley smelled of blossom and dust. I had the window open. I had been driving since before dawn with the window open, because the handle had come off in my hand somewhere back in the desert and now lay on the seat beside me like a thing I had been asked to deliver.', // PLACEHOLDER
      'You could see the groves from a long way off. They ran in rows right up to the feet of the mountains, dark and round and even, as if someone had combed the land and then buttoned it down.', // PLACEHOLDER
      'My father used to say you could find your way to Redlands with your eyes shut. He meant the smell. He may also have meant something about himself, but he was not a man to stop and point it out.', // PLACEHOLDER
      'I slowed for the first of the stop signs. There was nobody at the crossing in any direction. I stopped anyway, all the way, and sat there with the engine ticking, and looked down the long straight row of trees to where the light was going.', // PLACEHOLDER
    ],
  },

  praise: [
    {
      text: 'A book with the windows down. I read it in one long evening and was sorry to arrive.', // PLACEHOLDER
      source: 'Reviewer, Publication', // PLACEHOLDER
    },
    {
      text: 'Patient, dry and quietly devastating about fathers, weather and the price of land.', // PLACEHOLDER
      source: 'Reviewer, Publication', // PLACEHOLDER
    },
    {
      text: 'You can smell the orange blossom from the first page.', // PLACEHOLDER
      source: 'Reviewer, Publication', // PLACEHOLDER
    },
  ],

  bio: [
    'Author Name writes about roads, families and the places where the two run out. This is where a few true sentences will go: where the author grew up, what they did before this book, and where they live now.', // PLACEHOLDER
    'A Road to Redlands is the book they kept coming back to.', // PLACEHOLDER
  ],
  // PLACEHOLDER: import a portrait from src/assets and set it here; null draws the orange branch
  portrait: null,

  buyIntro: 'Ask for it by name, or order it from any of these.', // PLACEHOLDER
  buyLinks: [
    { label: 'Your local bookshop', note: 'Paperback', href: '#' }, // PLACEHOLDER
    { label: 'Online bookseller', note: 'Paperback', href: '#' }, // PLACEHOLDER
    { label: 'E-book store', note: 'E-book', href: '#' }, // PLACEHOLDER
  ],
};

export const title: string = book.titleLines.join(' ');
