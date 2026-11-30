import { defineMiddleware } from 'astro:middleware';

const CANONICAL_HOST = 'malihub.digital';
const REDIRECT_HOSTS = new Set(['www.malihub.digital', 'portail.malihub.digital']);

export const onRequest = defineMiddleware((context, next) => {
  const forwardedHost = context.request.headers.get('x-forwarded-host');
  const hostHeader = (forwardedHost || context.request.headers.get('host') || '').split(',')[0].trim().split(':')[0].toLowerCase();
  if (REDIRECT_HOSTS.has(hostHeader)) {
    const url = new URL(context.request.url);
    const target = `https://${CANONICAL_HOST}${url.pathname}${url.search}`;
    return context.redirect(target, 301);
  }
  return next();
});
