import { NextResponse } from 'next/server';
import { locales } from './lib/i18n.js';

export function proxy(request) {
  const redirects = {
    '/privacy-policy': '/privacy',
    '/idea-pin-downloader': '/pinterest-idea-pin-downloader',
    '/hinglish/guides': '/hinglish/blog',
    '/ar/guides': '/ar/blog',
  };
  const pathname = request.nextUrl.pathname;
  const isStaticAsset = /\.(?:avif|gif|ico|jpe?g|png|svg|webp|css|mjs|js|woff2?|json|txt|xml|map|webmanifest)$/i.test(pathname);
  const isServiceWorker = pathname === '/sw.js';
  const isWellKnown = pathname.startsWith('/.well-known/');
  const localeSwitch = request.cookies.get('kikpin_locale_switch')?.value === '1';
  const referer = request.headers.get('referer');
  let refererPath = '';
  try {
    const parsedReferer = referer ? new URL(referer) : null;
    if (parsedReferer?.origin === request.nextUrl.origin) refererPath = parsedReferer.pathname;
  } catch {
    refererPath = '';
  }
  const isArabicReferer = refererPath.startsWith('/ar/') || refererPath === '/ar';
  const hasArabicPreference = request.cookies.get('kikpin_locale')?.value === 'ar';
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  const isArabicPath = pathname === '/ar' || pathname.startsWith('/ar/');
  const isHinglishPath = pathname === '/hinglish' || pathname.startsWith('/hinglish/');
  const isExplicitLocalePath = locales.includes(firstSegment);
  const isEmbedPath = pathname === '/embed' || pathname.startsWith('/embed/');
  const localizedPath = (isArabicReferer || hasArabicPreference) && !isArabicPath && !isExplicitLocalePath && !isHinglishPath && !isEmbedPath && !localeSwitch && !isStaticAsset && !isWellKnown && pathname !== '/sitemap.xml' && pathname !== '/robots.txt'
    ? `/ar${pathname === '/' ? '' : pathname}`
    : pathname;
  const localizedAlias = localizedPath.startsWith('/ar/') ? localizedPath.slice(3) : localizedPath;
  const directLocaleRedirect = redirects[localizedPath];
  const redirectPath = directLocaleRedirect || redirects[localizedAlias];
  const destinationPath = directLocaleRedirect
    ? directLocaleRedirect
    : redirectPath
      ? `${localizedPath.startsWith('/ar/') ? '/ar' : ''}${redirectPath}`
      : localizedPath;
  if (destinationPath !== pathname) {
    const destination = new URL(destinationPath, request.url);
    destination.search = request.nextUrl.search;
    const isPermanentAlias = Boolean(redirectPath) && localizedPath === pathname;
    return NextResponse.redirect(destination, isPermanentAlias ? 308 : 307);
  }

  const locale = isHinglishPath ? 'hi-Latn' : locales.includes(firstSegment) ? firstSegment : 'en';
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-kikpin-locale', locale);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (localeSwitch) {
    response.cookies.set('kikpin_locale', '', { path: '/', maxAge: 0 });
    response.cookies.set('kikpin_locale_switch', '', { path: '/', maxAge: 0 });
  }
  else if (locale === 'ar' && !isStaticAsset && !isWellKnown && pathname !== '/sitemap.xml' && pathname !== '/robots.txt') {
    response.cookies.set('kikpin_locale', 'ar', { path: '/', maxAge: 31536000, sameSite: 'lax', secure: request.nextUrl.protocol === 'https:' });
  }
  const isHtmlPage = request.headers.get('accept')?.includes('text/html')
    && pathname !== '/sitemap.xml'
    && pathname !== '/robots.txt';

  if (pathname === '/llms.txt') {
    response.headers.set('Content-Type', 'text/plain; charset=utf-8');
    response.headers.set('Cache-Control', 'public, max-age=3600');
  } else if (isServiceWorker) {
    response.headers.set('Content-Type', 'application/javascript; charset=utf-8');
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  } else if (isWellKnown) {
    response.headers.set('Cache-Control', 'public, max-age=3600');
  } else if (isStaticAsset) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (isHtmlPage) {
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image).*)'],
};
