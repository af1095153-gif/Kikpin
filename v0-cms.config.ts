import { z } from 'zod';
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config';

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema.extend({
        category: fields.text(),
        excerpt: fields.textarea(),
        metaDescription: fields.textarea().optional(),
        modifiedDate: fields.date().optional(),
        locale: z.enum(['en', 'es', 'pt', 'ru', 'hi', 'ar']).default('en'),
        routePath: fields.text().optional(),
        translationOf: fields.text().optional(),
        coverAlt: fields.text().optional(),
      }),
    }),
    glossary: defineCollection({
      label: 'Glossary',
      schema: defaultSchema.extend({
        relatedUrl: fields.text().optional(),
      }),
    }),
  },
});
