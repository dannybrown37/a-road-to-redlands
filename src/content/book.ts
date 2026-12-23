import type { ImageMetadata } from 'astro';
import cover from '../assets/cover.jpg';
import portrait from '../assets/portrait.jpg';

/*
 * The facts, quotes and links on the site live here, and every statement has a source:
 * the Amazon listing, the back cover, or the author's blog. Keep it that way.
 */

const ISBN = '979-8171952280';
const PAGES = 312;
const PUBLISHED = '2026-09-04';

const BLOG = 'https://redlandsconnection.wordpress.com';

export interface Connection {
  name: string;
  sport: string;
  line: string;
  story: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Book {
  siteUrl: string;
  titleLines: [string, string];
  author: string;
  coverLine: string;
  description: string;
  cover: ImageMetadata;
  coverAlt: string;
  isbn: string;
  pages: number;
  published: string;
  trivia: { question: string; answer: string; story: string };
  about: { heading: string; blurb: string[]; backCover: string };
  connections: { heading: string; intro: string; entries: Connection[] };
  passage: { quote: string; context: string[]; story: string; storyLabel: string };
  bio: { paragraphs: string[]; career: Fact[]; url: string };
  portrait: ImageMetadata;
  portraitAlt: string;
  portraitCredit: string;
  buyUrl: string;
  details: Fact[];
  blogUrl: string;
}

export const book: Book = {
  siteUrl: 'https://dannybrown37.github.io',

  titleLines: ['A Road to', 'Redlands'],
  author: 'Obrey Brown',
  coverLine: 'Local sports writing covering this planet.',
  description:
    'A Road to Redlands by Obrey Brown: a veteran sports journalist’s stories connecting Redlands, California, with the wider sporting world.',

  cover,
  coverAlt:
    'Front cover of A Road to Redlands by Obrey Brown. Under stadium lights and dark mountains: ballplayers, coaches, a broadcaster, a drag racer, a golfer in mid-swing and a time-trial cyclist.',

  isbn: ISBN,
  pages: PAGES,
  published: PUBLISHED,

  // Question: back cover, word for word. Answer: the story it links to.
  trivia: {
    question:
      'Is there an athlete connected with Redlands who played for two Hall of Famers – football’s Vince Lombardi and basketball’s Jerry Tarkanian?',
    answer: 'Answer: Jim Weatherwax, Redlands High and the Green Bay Packers.',
    story: `${BLOG}/2018/04/02/darnold-de-roo-and-damon-just-part-of-connections/`,
  },

  // Heading and blurb: the Amazon listing. Second quote: the back cover.
  about: {
    heading: 'How one seemingly modest community became part of a much larger sports story',
    blurb: [
      'In A Road to Redlands, veteran sports journalist Obrey Brown uncovers an extraordinary collection of stories connecting Redlands, California, with athletes, coaches, legends, champions, and unforgettable moments from across the sporting world.',
      'From baseball icons and legendary coaches to Olympians, golfers, cyclists, football stars, basketball figures, race-car drivers, and thoroughbred racing, Brown reveals how one seemingly modest community became part of a much larger sports story.',
    ],
    backCover:
      'I-10 doesn’t necessarily count as A Road to Redlands. That “road” is a strength of mind, a connection of top athletes, coaches, managers, executives, media, educators and game officials.',
  },

  // Sixteen, eight a side: the bracket needs exactly that many.
  connections: {
    heading: 'Sixteen ways to get to Redlands',
    intro: 'A few of the connections Obrey Brown has written up on his blog. Each name opens his story.',
    entries: [
      {
        name: 'Tiger Woods',
        sport: 'Golf',
        line: 'Played nine holes at Redlands Country Club in December 1981, just as he was turning six.',
        story: `${BLOG}/2018/04/05/a-tiger-invitation-im-glad-i-didnt-turn-down/`,
      },
      {
        name: 'Gregg Popovich',
        sport: 'Basketball',
        line: 'Brought little Pomona-Pitzer to Redlands in January 1983 and won, years before the Spurs.',
        story: `${BLOG}/2018/11/24/gregg-popovich-hall-of-fame-career-from-pomona-pitzer/`,
      },
      {
        name: 'Louis Meyer',
        sport: 'Auto racing',
        line: 'Learned to race here around 1920, then won the Indianapolis 500 three times.',
        story: `${BLOG}/2018/05/25/lucky-louie-buttermilk-1939-crash-all-part-of-meyers-legend/`,
      },
      {
        name: 'Cadel Evans',
        sport: 'Cycling',
        line: 'Lost the 1998 Redlands Bicycle Classic by 20 seconds. Won the Tour de France in 2011.',
        story: `${BLOG}/2018/05/15/tour-de-france-theres-a-connection-to-redlands/`,
      },
      {
        name: 'Charles Paddock',
        sport: 'Track',
        line: 'Broke four world records in one day at the University of Redlands, April 23, 1921.',
        story: `${BLOG}/2018/04/23/gold-medalist-showed-up-in-redlands-set-records/`,
      },
      {
        name: 'Brian Billick',
        sport: 'Football',
        line: 'Redlands High, class of 1972. Head coach of the Baltimore Ravens when they won the Super Bowl.',
        story: `${BLOG}/2018/02/09/642/`,
      },
      {
        name: 'Ferguson Jenkins',
        sport: 'Baseball',
        line: 'Came to a youth clinic at Community Field in his Cubs uniform and a white limousine.',
        story: `${BLOG}/2018/09/29/a-chance-to-ask-ferguson-jenkins-about-durocher-in-redlands/`,
      },
      {
        name: 'Earl Anthony',
        sport: 'Bowling',
        line: 'Stopped to practice at Empire Bowl in 1982. A caller tipped off the newspaper.',
        story: `${BLOG}/2018/07/09/an-old-newspaper-reporters-trick-pro-bowler-earl-anthony-was-in-town/`,
      },
      {
        name: 'Landon Donovan',
        sport: 'Soccer',
        line: 'League MVP as a Redlands High freshman. Went on to score 57 goals for the United States.',
        story: `${BLOG}/2018/07/13/cup-talk-donovan-seemed-prepared-to-make-the-call/`,
      },
      {
        name: 'Jerry Tarkanian',
        sport: 'Basketball',
        line: 'First chewed on his famous towel while coaching Redlands High to a league title in 1960.',
        story: `${BLOG}/2018/02/27/722/`,
      },
      {
        name: 'Leah Pruett',
        sport: 'Drag racing',
        line: 'Raced from the age of eight in cars her father built. Reached Top Fuel in 2013.',
        story: `${BLOG}/2018/02/07/as-nhra-season-opens-dragster-leah-pruett-pritchett-returns-home/`,
      },
      {
        name: 'Robin Backhaus',
        sport: 'Swimming',
        line: 'The Redlands teenager took Olympic bronze in 1972. Mark Spitz needed a world record to win.',
        story: `${BLOG}/2018/08/28/it-took-a-world-record-to-keep-backhaus-from-olympic-gold/`,
      },
      {
        name: 'Babers and Egbunike',
        sport: 'Track',
        line: 'Raced stride for stride in a 4 x 400 relay here, then met again at the Los Angeles Olympics.',
        story: `${BLOG}/2018/06/25/wysockis-jump-from-redlands-to-l-a-games/`,
      },
      {
        name: 'Bob Karstens',
        sport: 'Basketball',
        line: 'The 1940s Harlem Globetrotter lived in Redlands, still shooting hook shots from half court in his 80s.',
        story: `${BLOG}/2018/02/16/a-harlem-globetrotter-in-redlands/`,
      },
      {
        name: 'Bobby Jones',
        sport: 'Golf',
        line: 'Beat Redlands golfer Phillips Finlay, 13 and 12, in a 1928 U.S. Amateur semifinal.',
        story: `${BLOG}/2018/08/15/a-search-was-on-for-redlands-golfer-phillips-finlay/`,
      },
      {
        name: 'Captain Bodgit',
        sport: 'Horse racing',
        line: 'Second by a head in the 1997 Kentucky Derby. Redlands horseman William Buster owned a share.',
        story: `${BLOG}/2018/05/04/no-inquiry-in-1997-victory-went-to-silver-charm-over-captain-bodgit/`,
      },
    ],
  },

  // The author's own words, exactly as published on the blog. Not text from the book.
  passage: {
    quote: 'I’d been talking to a baseball Hall of Famer and didn’t even know it.',
    context: [
      'Brown had taken a seat in the bleachers at a University of Redlands baseball game, next to an older man in a hat. It was the coach who told him afterward who it was.',
      'Duke Snider had driven up from Fallbrook to watch his grandson play center field.',
    ],
    story: `${BLOG}/2018/08/11/part-3-willie-almost-mickey-and-the-duke/`,
    storyLabel: 'Read the story of Brown and Snider',
  },

  // The blog's "About the Author" page.
  bio: {
    paragraphs: [
      'Obrey Brown came to Redlands in May 1979 to work for the local newspaper, the Daily Facts. Two years later he was its sports editor.',
      'For the next two decades he wrote a weekly column and covered thousands of high school and college games, with trips out to NASCAR, drag racing and golf. He later wrote for the Riverside Press-Enterprise, the San Bernardino Sun and the Orange County Register.',
    ],
    career: [
      { label: '1955', value: 'Born in Alameda, California' },
      { label: '1979', value: 'Joins the Redlands Daily Facts' },
      { label: '1981', value: 'Named sports editor' },
      { label: '2002', value: 'Leaves the Daily Facts' },
      { label: '2006', value: 'A Citrus Test: Football in Black and White, a novel' },
      { label: '2026', value: 'A Road to Redlands' },
    ],
    url: `${BLOG}/about-the-author/`,
  },
  portrait,
  portraitAlt:
    'Obrey Brown in a white shirt, maroon tie and black-framed glasses, leaning back in a leather armchair. A black dog with a gray muzzle sits in front of the chair.',
  portraitCredit: 'Photo: Chet Brown',

  buyUrl: 'https://www.amazon.com/dp/B0HJ19LVFD',
  details: [
    { label: 'Format', value: 'Paperback' },
    { label: 'Length', value: `${PAGES} pages` },
    { label: 'Trim', value: '6 x 9 in' },
    {
      label: 'Published',
      value: new Date(PUBLISHED).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
    },
    { label: 'Publisher', value: 'Independently published' },
    { label: 'ISBN-13', value: ISBN },
  ],
  blogUrl: `${BLOG}/`,
};

export const title: string = book.titleLines.join(' ');
