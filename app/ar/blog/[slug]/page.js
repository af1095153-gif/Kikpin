import { notFound } from 'next/navigation';
import { arabicPosts } from '../../../../src/arabicBlogPosts';
import { ArabicBlogArticle } from '../../../../src/components/ArabicBlogArticle';

const site = 'https://kikpin.me';

export const dynamicParams = false;

export function generateStaticParams() {
  return arabicPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = arabicPosts.find((item) => item.slug === slug);
  if (!post) return {};

  const canonical = `${site}/ar/blog/${post.slug}`;
  const englishCanonical = `${site}/blog/${post.englishSlug}`;
  const hinglishCanonical = `${site}/hinglish/blog/${post.hinglishSlug}`;
  const title = `${post.title} | KikPin بالعربية`;
  return {
    title,
    description: post.metaDescription,
    alternates: {
      canonical,
      languages: {
        en: englishCanonical,
        ar: canonical,
        'hi-Latn': hinglishCanonical,
        'x-default': englishCanonical,
      },
    },
    openGraph: {
      title,
      description: post.metaDescription,
      type: 'article',
      url: canonical,
      locale: 'ar_AR',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified || post.datePublished,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.metaDescription,
    },
  };
}

export default async function ArabicBlogArticlePage({ params }) {
  const { slug } = await params;
  const post = arabicPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <ArabicBlogArticle post={post} />;
}
