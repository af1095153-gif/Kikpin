import { notFound } from 'next/navigation';
import { cms } from '../../../../../lib/cms';
import { hinglishPosts } from '../../../../../src/hinglishBlogPosts';
import { HinglishBlogArticle } from '../../../../../src/components/HinglishBlogArticle';

const site = 'https://kikpin.me';
const arabicSlugs = {
  'kya-pinterest-video-download-karna-safe-legal-hai': 'is-it-legal-safe-to-download-pinterest-videos',
  'iphone-camera-roll-android-gallery-pinterest-video-save': 'save-pinterest-videos-to-iphone-camera-roll-android-gallery',
  'pinterest-video-idea-pins-audio-ke-sath-download': 'how-to-download-pinterest-videos-idea-pins-with-audio',
  'pinterest-video-download-nahi-ho-raha-fix-guide': 'troubleshooting-pinterest-downloads',
  'pinterest-video-quality-720p-1080p-4k-formats': 'pinterest-video-quality-720p-1080p-4k',
};

export function generateStaticParams() {
  return hinglishPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = hinglishPosts.find((item) => item.slug === slug);
  if (!post) return {};

  const canonical = `${site}/hinglish/blog/${post.slug}`;
  const englishCanonical = `${site}/blog/${post.englishSlug}`;
  const cmsTranslations = (await cms.getEntries('blog'))
    .filter(({ data }) => data.status === 'published' && data.translationOf === post.englishSlug && data.routePath)
    .map(({ data }) => [data.locale, `${site}${data.routePath}`]);
  const title = `${post.title} | KikPin Hinglish Blog`;
  return {
    title,
    description: post.metaDescription,
    alternates: {
      canonical,
      languages: {
        en: englishCanonical,
        ...Object.fromEntries(cmsTranslations),
        ...(arabicSlugs[post.slug] ? { ar: `${site}/ar/blog/${arabicSlugs[post.slug]}` } : {}),
        'hi-Latn': canonical,
        'x-default': englishCanonical,
      },
    },
    openGraph: {
      title,
      description: post.metaDescription,
      type: 'article',
      url: canonical,
      siteName: 'KikPin',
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

export default async function HinglishBlogArticlePage({ params }) {
  const { slug } = await params;
  const post = hinglishPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <HinglishBlogArticle post={post} />;
}
