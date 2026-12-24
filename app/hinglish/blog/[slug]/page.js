import { notFound } from 'next/navigation';
import { hinglishPosts } from '../../../../src/hinglishBlogPosts';
import { HinglishBlogArticle } from '../../../../src/components/HinglishBlogArticle';

const site = 'https://kikpin.me';

export function generateStaticParams() {
  return hinglishPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = hinglishPosts.find((item) => item.slug === slug);
  if (!post) return {};

  const canonical = `${site}/hinglish/blog/${post.slug}`;
  const englishCanonical = `${site}/blog/${post.englishSlug}`;
  const title = `${post.title} | KikPin Hinglish Blog`;
  return {
    title,
    description: post.metaDescription,
    alternates: {
      canonical,
      languages: {
        en: englishCanonical,
        'hi-Latn': canonical,
        'x-default': englishCanonical,
      },
    },
    openGraph: {
      title,
      description: post.metaDescription,
      type: 'article',
      url: canonical,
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

export default async function HinglishBlogArticlePage({ params }) {
  const { slug } = await params;
  const post = hinglishPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <HinglishBlogArticle post={post} />;
}
