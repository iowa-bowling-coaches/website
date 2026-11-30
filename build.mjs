import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'dist');
const origin = 'https://www.iowabowlingcoaches.org';
const data = JSON.parse(await readFile(path.join(root, 'src', 'data', 'wordpress-content.json'), 'utf8'));
const historyRecords = JSON.parse(await readFile(path.join(root, 'src', 'data', 'history-records.json'), 'utf8'));

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const plainText = html => String(html)
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&hellip;/g, '…')
  .replace(/&nbsp;/g, ' ')
  .replace(/&#8217;/g, '’')
  .replace(/&#8211;/g, '–')
  .replace(/&amp;/g, '&')
  .replace(/&#x([0-9a-f]+);/gi, (_, value) => String.fromCodePoint(Number.parseInt(value, 16)))
  .replace(/&#(\d+);/g, (_, value) => String.fromCodePoint(Number(value)))
  .replace(/\s+/g, ' ')
  .trim();

const localize = html => String(html)
  .replaceAll(`${origin}/wp-content/uploads/`, '/wp-content/uploads/')
  .replaceAll(`${origin}/33-2/`, '/awards/')
  .replaceAll(`${origin}/history/`, '/history/')
  .replaceAll(`${origin}/links/`, '/links/')
  .replaceAll(`${origin}/hall-of-fame/`, '/hall-of-fame/')
  .replace(/\sclass="wp-[^"]*"/g, '')
  .replace(/\sdata-(?:type|id)="[^"]*"/g, '');

const formattedDate = value => new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Chicago',
}).format(new Date(`${value.slice(0, 10)}T12:00:00-06:00`));

const navItems = [
  ['home', '/', 'Home'],
  ['awards', '/awards/', 'Awards'],
  ['history', '/history/', 'History'],
  ['hall-of-fame', '/hall-of-fame/', 'Hall of Fame'],
  ['links', '/links/', 'Links'],
];

const bowlingMark = `<svg class="brand-mark" viewBox="0 0 54 64" aria-hidden="true"><path d="M22 5c0 5-4 8-4 13 0 3 2 6 4 8-8 3-14 11-14 20 0 9 8 14 19 14s19-5 19-14c0-9-6-17-14-20 2-2 4-5 4-8 0-5-4-8-4-13h-3l-2 7-2-7h-3Z"/><circle cx="23" cy="44" r="2.3"/><circle cx="31" cy="41" r="2.3"/><circle cx="32" cy="49" r="2.3"/></svg>`;

const header = current => `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="/" aria-label="Iowa Bowling Coaches Association home">${bowlingMark}<span><strong>Iowa Bowling Coaches</strong><small>Supporting Iowa high school bowling</small></span></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="site-navigation">Menu</button>
    <nav id="site-navigation" class="site-nav" aria-label="Main navigation">${navItems.map(([key, href, label]) => `<a href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  </div>
</header>`;

const page = ({ title, description, current, content, canonical = '/', bodyClass = '' }) => `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#10254a">
  <link rel="canonical" href="${origin}${canonical}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  ${current === 'history' ? '' : '<link rel="stylesheet" href="/fonts.css">'}
  <link rel="stylesheet" href="/styles.css?v=20261129-1">
  <title>${escapeHtml(title)} | Iowa Bowling Coaches Association</title>
</head><body class="${bodyClass}">
${header(current)}
<main id="main">${content}</main>
<footer class="site-footer"><div><p><strong>Iowa Bowling Coaches Association</strong></p><p>Celebrating and supporting high school bowlers and coaches across Iowa.</p></div><p class="footer-links"><a href="/awards/">Awards archive</a><a href="/history/">Historical records</a></p></footer>
<script src="/site.js" defer></script>
</body></html>\n`;

const findPage = title => data.pages.find(item => item.title === title);
const awardsPage = findPage('Awards');
const historyPage = findPage('History');
const linksPage = findPage('Links');
const hallPage = findPage('Hall of Fame');
if (!awardsPage || !historyPage || !linksPage || !hallPage) throw new Error('A required WordPress page is missing from the snapshot.');

const historyAppeal = {
  date: '2026-11-26',
  slug: 'help-preserve-iowa-bowling-history',
  title: 'Help preserve Iowa high school bowling history',
  excerpt: 'Help us find missing state tournament programs, including booklets from the Bowling Proprietors tournaments held from 1970 to 2009.',
  content: `<p>Do you have a state tournament program tucked away in a binder or a box of old bowling records? The Iowa Bowling Coaches Association is looking for materials that help tell the story of high school bowling across Iowa.</p>
  <p>Our <a href="/history/">history archive</a> has some programs and official results, but we’re still looking for these souvenir booklets:</p>
  <ul>
    <li><strong>2010–2020:</strong> State tournament programs from 2010, 2012, 2014–2017, and 2020. We have the 2020 qualifier letter, but we’re still looking for the program.</li>
    <li><strong>Recent tournaments:</strong> Programs from 2021 and 2023–2026, including any separate boys’ or girls’ editions.</li>
    <li><strong>Bowling Proprietors tournaments (1970–2009):</strong> Programs from the Iowa Association of Bowling Proprietors’ invitational state meets, plus any results or team photos you’ve saved from that era.</li>
  </ul>
  <p>We’d also welcome early girls’ state tournament programs, brackets, newspaper clippings, and firsthand memories. Even a single page or a note about where to look is useful.</p>
  <p>If you have something to share, tell us the year or season, school or team, and what you have. You can include a link to a scan or photo, or leave a reply email and let us know if you have a paper copy or need help sharing a file.</p>
  <h2>Share a piece of bowling history</h2>
  <p>Submissions go to the association for review and are not posted automatically. Please don’t include private student information. If you leave a reply email, we’ll use it to follow up about your contribution.</p>
  <form class="history-form" action="/api/history-submissions" method="post">
    <label>Your name <span>(optional)</span><input name="name" maxlength="120" autocomplete="name"></label>
    <label>Reply email <span>(optional)</span><input name="email" type="email" maxlength="254" autocomplete="email"></label>
    <label>What would you like to share?<textarea name="message" rows="6" maxlength="4000" required></textarea></label>
    <label>Link to a scan, photo, or document <span>(optional)</span><input name="link" type="url" maxlength="1000" placeholder="https://"></label>
    <div hidden><label>Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <button class="button primary" type="submit">Send contribution</button>
  </form>`,
};
const posts = [historyAppeal, ...data.posts].sort((a, b) => b.date.localeCompare(a.date));
const postPath = post => `/${post.date.slice(0, 4)}/${post.date.slice(5, 7)}/${post.date.slice(8, 10)}/${post.slug}/`;
const articleCards = posts.map(post => `<article class="update-card">
  <p class="eyebrow">${formattedDate(post.date)}</p>
  <h2><a href="${postPath(post)}">${post.title}</a></h2>
  <p>${escapeHtml(plainText(post.excerpt || post.content))}</p>
  <a class="text-link" href="${postPath(post)}">Read update <span aria-hidden="true">→</span></a>
</article>`).join('');

const home = page({
  title: 'Home',
  description: 'Awards, history, and updates from the Iowa Bowling Coaches Association.',
  current: 'home',
  canonical: '/',
  bodyClass: 'home',
  content: `<section class="hero"><div class="hero-content"><p class="eyebrow light">Iowa high school bowling</p><h1>Honoring excellence.<br>Preserving the history.</h1><p>Find All-State and All-District awards, historic tournament records, and association updates in one place.</p><div class="hero-actions"><a class="button primary" href="/awards/">View awards</a><a class="button secondary" href="/history/">Explore history</a></div></div><div class="lane-art" aria-hidden="true"><span class="pin pin-one"></span><span class="pin pin-two"></span><span class="ball"><i></i><i></i><i></i></span></div></section>
  <section class="quick-links" aria-label="Featured resources"><a href="/awards/"><span>Latest honors</span><strong>2025–26 Awards</strong><i>All-State and All-District selections</i></a><a href="/history/"><span>From the archive</span><strong>State records</strong><i>Documents spanning Iowa bowling history</i></a><a href="/hall-of-fame/"><span>Coming next</span><strong>Hall of Fame</strong><i>A new home for lasting achievements</i></a></section>
  <section class="section-wrap updates"><div class="section-heading"><div><p class="eyebrow">Association news</p><h2>Latest updates</h2></div><p>Announcements and season information for Iowa bowling coaches.</p></div><div class="card-grid">${articleCards}</div></section>`,
});

const contentPage = ({ source, current, canonical, description, intro, extraClass = '' }) => page({
  title: source.title,
  description,
  current,
  canonical,
  bodyClass: extraClass,
  content: `<section class="page-hero"><div><p class="eyebrow">Iowa Bowling Coaches Association</p><h1>${source.title}</h1><p>${intro}</p></div></section><article class="content-shell ${extraClass}">${localize(source.content)}</article>`,
});

const awards = contentPage({ source: awardsPage, current: 'awards', canonical: '/awards/', description: 'Iowa high school bowling All-State, All-District, and Academic All-State awards.', intro: 'All-State, All-District, and Academic All-State recognition by season.', extraClass: 'awards-content' });
const archiveTable = (caption, headings, rows) => `<table class="archive-table">
  <caption>${escapeHtml(caption)}</caption>
  <thead><tr>${headings.map(heading => `<th scope="col">${escapeHtml(heading)}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([year, ...cells]) => `<tr><th scope="row">${escapeHtml(year)}</th>${cells.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const seasonOf = year => `${year - 1}–${String(year).slice(-2)}`;
const historyContent = `
  <nav class="archive-index" aria-label="History sections">
    <a href="#programs">Programs and documents</a>
    <a href="#state-champions">State champions</a>
    <a href="#meet-notes">Tournament notes</a>
    <a href="#early-history">Early history</a>
  </nav>
  <section class="archive-section" aria-labelledby="programs">
    <h2 id="programs">Programs and documents</h2>
    <p>Original scans from the association’s collection, listed by school year.</p>
    <ul class="archive-programs">${historyRecords.programs.map(([year, name, file]) => `<li><span>${seasonOf(year)}</span><a href="/wp-content/uploads/${escapeHtml(file)}">${year} ${escapeHtml(name)} (PDF)</a></li>`).join('')}</ul>
  </section>
  <section class="archive-section" aria-labelledby="state-champions">
    <h2 id="state-champions">State champions</h2>
    ${archiveTable('Boys’ team champions, 2010–2026', ['Year', 'Class 1A', 'Class 2A', 'Class 3A'], historyRecords.boysChampions)}
    <p class="archive-source">Source: IHSAA Bowling Record Book, 2026 edition. Class 3A began in 2015.</p>
    ${archiveTable('Girls’ team championship matches, 2025–2026', ['Year', 'Class', 'Champion', 'Runner-up', 'Final'], historyRecords.girlsFinals)}
    <p class="archive-source">Source: Iowa Girls High School Athletic Union final brackets. Scores show games won in the championship match.</p>
  </section>
  <section class="archive-section" aria-labelledby="meet-notes">
    <h2 id="meet-notes">State tournament notes</h2>
    <p>Meet details from the IHSAA tournament information packets. These are summaries, not souvenir programs.</p>
    ${historyRecords.meetNotes.map(([year, dates, venue, notes]) => `<h3>${year} state tournament</h3><p><strong>${escapeHtml(dates)} · ${escapeHtml(venue)}</strong><br>${escapeHtml(notes)}</p>`).join('')}
  </section>
  <section class="archive-section" aria-labelledby="early-history">
    <h2 id="early-history">Early Iowa high school bowling</h2>
    <p>The Iowa Association of Bowling Proprietors ran invitational state meets before the IHSAA began sanctioning boys’ bowling in 2010. The earliest meet in the IHSAA record book was held at Crown Bowl in Oskaloosa in 1970.</p>
    <p>The first IGHSAU girls’ state meet took place at Plaza Lanes in Des Moines in 2007. Red Oak and Ottumwa took the 1A and 2A team titles, respectively. Tracy Mellott and Amanda Steinke won the first individual titles in those classes.</p>
    <p>In 2008, after Urbandale coach Chuckie Geilenfeld spoke with Iowa Girls Coaches Association executive secretary Mark Tiby, the association brought girls’ and boys’ bowling coaches into its membership. Waterloo coach Bob Kunkle served as its first bowling chair.</p>
    ${archiveTable('Selected Bowling Proprietors team champions, 1970–2006', ['Year', 'Class', 'Champion', 'Score'], historyRecords.proprietorsChampions)}
    <p class="archive-source">Sources: IHSAA Bowling Record Book, IGHSAU bowling history, and Iowa Girls Coaches Association history. Invitational records are incomplete.</p>
  </section>
  <section class="archive-section" aria-labelledby="contribute">
    <h2 id="contribute">Help fill the gaps</h2>
    <p>We’re still looking for original programs, photos, and results, especially from the Bowling Proprietors era.</p>
    <a class="text-link" href="${postPath(historyAppeal)}">See what’s missing and share a contribution <span aria-hidden="true">→</span></a>
  </section>`;
const history = contentPage({ source: { ...historyPage, content: historyContent }, current: 'history', canonical: '/history/', description: 'Iowa high school bowling history, with original program scans, state champions, and meet notes.', intro: 'Browse state tournament programs, championship results, and the early history of high school bowling in Iowa.', extraClass: 'history-content' });
const links = page({
  title: 'Links', current: 'links', canonical: '/links/',
  description: 'Official Iowa high school bowling organizations and resources.',
  content: `<section class="page-hero"><div><p class="eyebrow">Official resources</p><h1>Links</h1><p>State organizations serving Iowa high school bowlers, schools, and coaches.</p></div></section><section class="content-shell link-cards"><a href="https://www.iahsaa.org/bowling/"><span>IHSAA</span><strong>Iowa High School Athletic Association</strong><i>Official boys bowling information and postseason resources</i></a><a href="https://ighsau.org/sports/bowling"><span>IGHSAU</span><strong>Iowa Girls High School Athletic Union</strong><i>Official girls bowling information and postseason resources</i></a></section>`,
});
const hall = page({
  title: 'Hall of Fame', current: 'hall-of-fame', canonical: '/hall-of-fame/',
  description: 'Iowa Bowling Coaches Association Hall of Fame.',
  content: `<section class="page-hero hall-hero"><div><p class="eyebrow">Recognizing lasting impact</p><h1>Hall of Fame</h1><p>A permanent home for the coaches and contributors who shaped Iowa high school bowling.</p></div></section><section class="content-shell coming-soon"><div class="medallion" aria-hidden="true">IBCA</div><p class="eyebrow">Coming soon</p><h2>Building the inaugural collection</h2><p>${escapeHtml(plainText(hallPage.content))} We’ll share inductees and nomination information here as the program develops.</p></section>`,
});

const articlePages = posts.map(post => ({
  route: postPath(post),
  html: page({
    title: post.title,
    description: plainText(post.excerpt || post.content).slice(0, 155),
    current: 'home', canonical: postPath(post), bodyClass: 'article-page',
    content: `<article class="article-shell"><a class="back-link" href="/">← All updates</a><p class="eyebrow">${formattedDate(post.date)}</p><h1>${post.title}</h1><div class="article-body">${localize(post.content)}</div></article>`,
  }),
}));

const notFound = page({
  title: 'Page not found', description: 'The requested page could not be found.', canonical: '/404.html',
  content: `<section class="not-found"><p class="eyebrow">404</p><h1>That page is out of bounds.</h1><p>The page may have moved during our website update.</p><a class="button primary" href="/">Return home</a></section>`,
});

const routes = [
  ['index.html', home],
  ['awards/index.html', awards],
  ['history/index.html', history],
  ['links/index.html', links],
  ['hall-of-fame/index.html', hall],
  ['history/thank-you/index.html', page({
    title: 'Thank you for sharing', description: 'Your bowling history contribution was received.', canonical: '/history/thank-you/',
    content: '<article class="article-shell"><h1>Thank you for helping preserve Iowa bowling history.</h1><p>Your contribution was received. If you left a reply email, the association can follow up with you.</p><a class="text-link" href="/history/">Explore the history archive</a></article>',
  })],
  ['404.html', notFound],
  ...articlePages.map(article => [`${article.route.slice(1)}index.html`, article.html]),
];

const sitemapUrls = ['/', '/awards/', '/history/', '/links/', '/hall-of-fame/', ...posts.map(postPath)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(url => `  <url><loc>${origin}${url}</loc></url>`).join('\n')}\n</urlset>\n`;
const redirects = [
  '/33-2/ /awards/ 301',
  '/about-theme/ / 301',
  '/contact-theme/ / 301',
  '/sample-page/ / 301',
  '/home/ / 301',
].join('\n') + '\n';
const headers = `/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: SAMEORIGIN\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/wp-content/uploads/*\n  Cache-Control: public, max-age=31536000, immutable\n`;

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const [relative, html] of routes) {
  const destination = path.join(out, relative);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, 'utf8');
}
await cp(path.join(root, 'public'), out, { recursive: true });
await Promise.all([
  writeFile(path.join(out, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, 'utf8'),
  writeFile(path.join(out, '_redirects'), redirects, 'utf8'),
  writeFile(path.join(out, '_headers'), headers, 'utf8'),
  writeFile(path.join(out, '_routes.json'), JSON.stringify({ version: 1, include: ['/api/history-submissions'], exclude: [] }) + '\n', 'utf8'),
]);
console.log(`Built ${routes.length} HTML pages and ${data.media.length} preserved media items in dist/.`);
