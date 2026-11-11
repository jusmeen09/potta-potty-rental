import { siteUrl, phoneDisplay, phoneHref, phoneIcon, deskHours, clarity } from './site.mjs';
import { priceSummary } from './price-data.mjs';

// Building blocks for the pages that use the homepage layout (`main.home`):
// the state pages, the location hub and the service pages. The homepage itself
// is hand-written in index.html, so its unit cards must be kept in step with
// `unitCards` below. Styles are the `.home-*` blocks at the end of styles.css.

export const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

// ada-restroom.webp does not show an accessible unit, so the ADA unit is shown as a plan drawing.
export const adaPlan = `<svg class="home-plan" viewBox="0 0 300 360" focusable="false"><rect x="20" y="20" width="260" height="300" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><line x1="90" y1="320" x2="210" y2="320" stroke="#fff" stroke-width="6"/><path d="M90 320 A120 120 0 0 1 210 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/><line x1="210" y1="320" x2="210" y2="200" stroke="currentColor" stroke-width="2"/><rect x="196" y="40" width="64" height="78" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="228" cy="96" rx="22" ry="16" fill="none" stroke="currentColor" stroke-width="2"/><line x1="270" y1="70" x2="270" y2="190" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="150" y1="30" x2="250" y2="30" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle class="home-plan__accent" cx="128" cy="178" r="96" fill="none" stroke-width="2" stroke-dasharray="6 5"/><text x="128" y="182" text-anchor="middle" class="home-plan__dim">60 in. turning space</text></svg>`;

export const cardSizes = '(max-width: 600px) calc(100vw - 32px), (max-width: 1000px) 45vw, 290px';

// The four unit cards, the same as the homepage's. Prices must match price-data.mjs.
export const unitCards = [
  { key: 'standard', slug: 'standard-porta-potty-rental', name: 'Standard porta potty', image: '/assets/homepage/standard-restroom.webp', tag: 'Events and job sites', text: 'One cabin with a holding tank, vent, lockable door and toilet paper. No power or water needed.', price: `<strong>About ${priceSummary.standardDay}</strong> a day` },
  { key: 'ada', slug: 'ada-portable-toilet-rental', name: 'ADA portable toilet', drawing: adaPlan, tag: 'Accessible', text: 'Ground-level entry, a wider door, grab rails and room to turn a wheelchair. Plan at least one per group of units.', price: `<strong>About ${priceSummary.adaDay}</strong> a day` },
  { key: 'trailer', slug: 'restroom-trailer-rental', name: 'Restroom trailer', image: '/assets/homepage/restroom-trailer.webp', tag: 'Weddings and VIP', text: 'Flushing toilets, running-water sinks and lighting, often with climate control. Needs power and a level pad.', price: `<strong>From about ${priceSummary.trailerDay.split('–')[0]}</strong> a day` },
  { key: 'handwash', slug: 'portable-handwashing-station-rental', name: 'Handwashing station', image: '/assets/homepage/handwash-station.webp', tag: 'Food areas', text: 'Foot-pump sinks with fresh water and soap. No plumbing needed; set it beside the toilets or the food area.', price: '<strong>About $25–$40</strong> a day' },
];

/** The unit cards. `names` varies the link text by unit key; `exclude` drops one unit by slug. */
export const unitCardList = (names = {}, { exclude = '' } = {}) => {
  const list = unitCards.filter((unit) => unit.slug !== exclude);
  return `<div class="home-units${list.length === 3 ? ' home-units--3' : ''}">${list.map((unit) => `<article class="home-unit"><a class="home-unit__media${unit.drawing ? ' home-unit__media--plan' : ''}" href="/service/${unit.slug}/" tabindex="-1" aria-hidden="true">${unit.drawing || `<img src="${unit.image}" sizes="${cardSizes}" alt="" loading="lazy" />`}</a><div class="home-unit__body"><p class="home-tag">${unit.tag}</p><h3><a href="/service/${unit.slug}/">${names[unit.key] || unit.name}</a></h3><p>${unit.text}</p><p class="home-unit__price">${unit.price}</p></div></article>`).join('')}</div>`;
};

export const callLink = (label, placement, variant = 'call') => `<a class="home-btn home-btn--${variant}" href="tel:${phoneHref}" data-cta-location="${placement}">${phoneIcon}<span>${label}</span></a>`;
export const chips = (items) => `<ul class="home-chips">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
export const crumbs = (items) => `<nav class="home-crumbs" aria-label="Breadcrumb">${items.map(([href, label], index) => (index === items.length - 1 ? `<span aria-current="page">${label}</span>` : `<a href="${href}">${label}</a>`)).join('<span aria-hidden="true">/</span>')}</nav>`;

/** Alternate white and tinted bands in whatever order the sections end up. Empty sections are dropped. */
export const bands = (sections) => sections.filter(Boolean).map((section, index) => section.replace('class="home-section"', `class="home-section${index % 2 ? ' home-section--tint' : ''}"`)).join('\n');

/** Everything in <head> before the page's schema. `preload` is the hero image, or null when the hero has none. */
export const headAssets = (title, description, canonical, { image = '/assets/homepage/cover.webp', preload = '/assets/homepage/hero.webp' } = {}) => `<meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Star Portable Restrooms" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${siteUrl}${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <meta name="theme-color" content="#c92536" />
  ${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high" />` : ''}
  <link rel="stylesheet" href="/styles.css" />
  ${clarity}`;

const ticks = '<ul class="home-ticks"><li>Toll-free, no obligation</li><li>Open 7 days a week</li><li>One day to long-term</li></ul>';

/**
 * The page hero. Without `figure` it is the full-width photo hero used by the
 * location pages; with `figure` (an <img> or the ADA plan) the copy sits on the
 * left and the unit on the right, as on a product page.
 */
export const heroSection = ({ crumbItems, pill, title, lede, call, ghost = ['#units', 'See units and prices'], figure = '' }) => {
  const copy = `${crumbs(crumbItems)}
      <p class="home-pill">${pill}</p>
      <h1 class="home-hero__title" id="hero-title">${title}</h1>
      <p class="home-hero__lead">${lede}</p>
      <div class="home-hero__actions">${call}<a class="home-btn home-btn--ghost" href="${ghost[0]}">${ghost[1]}</a></div>
      ${ticks}`;
  if (figure) {
    return `<section class="home-hero home-hero--page home-hero--product" aria-labelledby="hero-title">
    <div class="home-wrap home-hero__inner home-hero__grid">
      <div class="home-hero__copy">${copy}</div>
      ${figure}
    </div>
  </section>`;
  }
  return `<section class="home-hero home-hero--page" aria-labelledby="hero-title">
    <img class="home-hero__photo" src="/assets/homepage/hero.webp" sizes="100vw" alt="A portable toilet on grass beside a gravel path while an outdoor event is set up" fetchpriority="high" />
    <div class="home-wrap home-hero__inner">
      ${copy}
    </div>
  </section>`;
};

export const finalSection = (heading, placement) => `<section class="home-final" aria-labelledby="final-title">
    <img class="home-final__photo" src="/assets/homepage/final-cta.webp" sizes="100vw" alt="" loading="lazy" />
    <div class="home-wrap home-final__inner">
      <h2 id="final-title">${heading}</h2>
      <p>Call the rental desk with your ZIP code and dates. ${deskHours}.</p>
      ${callLink(`Call ${phoneDisplay}`, placement, 'light')}
    </div>
  </section>`;

/** A table with a caption, row headers in the first column. `prose` is for sentence-length cells. */
export const table = ({ caption, head, rows }, { prose = false } = {}) => `<div class="home-table-wrap"><table class="home-table${prose ? ' home-table--prose' : ''}"><caption>${caption}</caption><thead><tr>${head.map((cell) => `<th scope="col">${cell}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, index) => (index === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

/** The FAQ accordion. Answers may contain links, so they are not escaped. */
export const faqList = (items) => `<div class="faq-list">${items.map(([question, answer], index) => `<article class="faq-item${index === 0 ? ' open' : ''}" data-faq-item><button class="faq-question" type="button" aria-expanded="${index === 0}" data-faq-button>${question}<span class="faq-plus">+</span></button><div class="faq-answer"><div><p>${answer}</p></div></div></article>`).join('')}</div>`;
