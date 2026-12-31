import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { cleanText, paragraphs, webAddress } from './lib/fields';
import { SIDE } from './lib/bracket';

const file = (name: string): Loader => glob({ base: './src/content/pages', pattern: `${name}.yml` });

const text = z.preprocess(cleanText, z.string().optional());
const requiredText = z.preprocess(cleanText, z.string());
const altText = z.preprocess(cleanText, z.string().default(''));
const paragraphText = z.preprocess(paragraphs, z.array(z.string()));
const link = z.preprocess(webAddress, z.string().optional());
const requiredLink = z.preprocess(webAddress, z.string());

const book = defineCollection({
  loader: file('book'),
  schema: ({ image }) =>
    z.object({
      coverLine: requiredText,
      description: requiredText,
      cover: image(),
      coverAlt: altText,
      buyLink: requiredLink,
      blogLink: requiredLink,
      format: z.enum(['Paperback', 'Hardcover']),
      pages: z.coerce.number().int().positive(),
      size: text,
      published: z.coerce.date(),
      publisher: text,
      isbn: requiredText,
      stores: z.preprocess((value) => value ?? [], z.array(z.object({ name: requiredText, city: text, link }))),
    }),
});

const trivia = defineCollection({
  loader: file('trivia'),
  schema: z.object({ question: requiredText, answer: requiredText, story: link, source: text }),
});

const about = defineCollection({
  loader: file('about'),
  schema: z.object({
    heading: requiredText,
    text: paragraphText.pipe(z.array(z.string()).nonempty()),
    backCover: requiredText,
  }),
});

const connections = defineCollection({
  loader: file('connections'),
  schema: z.object({
    heading: requiredText,
    intro: text,
    entries: z
      .array(z.object({ name: requiredText, sport: requiredText, line: requiredText, story: link }))
      .length(SIDE * 2, `The bracket needs exactly ${SIDE * 2} connections`),
  }),
});

const passage = defineCollection({
  loader: file('passage'),
  schema: z.object({ quote: requiredText, context: paragraphText, story: requiredLink, storyLabel: requiredText }),
});

const author = defineCollection({
  loader: file('author'),
  schema: ({ image }) =>
    z.object({
      bio: paragraphText,
      portrait: image(),
      portraitAlt: altText,
      portraitCredit: text,
      career: z.preprocess((value) => value ?? [], z.array(z.object({ year: requiredText, event: requiredText }))),
      link,
    }),
});

export const collections = { book, trivia, about, connections, passage, author };
