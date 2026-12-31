import { notFound } from 'next/navigation';
import { cms } from '../../../../../lib/cms';
import { arabicPosts } from '../../../../../src/arabicBlogPosts';
import { ArabicBlogArticle } from '../../../../../src/components/ArabicBlogArticle';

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
  const cmsTranslations = (await cms.getEntries('blog'))
    .filter(({ data }) => data.status === 'published' && data.translationOf === post.englishSlug && data.routePath)
    .map(({ data }) => [data.locale, `${site}${data.routePath}`]);
  const title = `${post.title} | KikPin بالعربية`;
  return {
    title,
    description: post.metaDescription,
    alternates: {
      canonical,
      languages: {
        en: englishCanonical,
        ...Object.fromEntries(cmsTranslations),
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
      siteName: 'KikPin',
      locale: 'ar_AR',
      images: [{ url: `${site}/icons/icon-512.png`, width: 512, height: 512, alt: 'KikPin' }],
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified || post.datePublished,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: post.metaDescription,
      images: [`${site}/icons/icon-512.png`],
    },
  };
}

export default async function ArabicBlogArticlePage({ params }) {
  const { slug } = await params;
  const post = arabicPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <ArabicBlogArticle post={post} />;
}
