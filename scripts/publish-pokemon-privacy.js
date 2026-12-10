/**
 * CloudFront in front of S3 serves only real object keys.
 * A trailing slash is rewritten to index.html (privacy/ -> privacy/index.html).
 * The extensionless key cannot live next to the privacy/ directory on disk,
 * so the deploy copies privacy.html onto that key with an HTML content type.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const buildDir = path.join(root, 'build');
const policy = require('../src/main/pages/pokemon/privacyPolicy.json');

const EMAIL = 'drew@lucrumweb.com';
const PUBLISHED = 'lucrumweb.com/pokemon-deal-finder/privacy';
const CANONICAL = 'https://lucrumweb.com/pokemon-deal-finder/privacy';
const TITLE = 'Privacy policy | Pokémon Deal Finder';
const PHONE_DISPLAY = '+1 909-358-5018';
const PHONE_TEL = '+19093585018';

const SOCIALS = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61558051480602'],
  ['Instagram', 'https://www.instagram.com/lucrumweb/'],
  ['Twitter', 'https://twitter.com/LucrumWeb'],
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkify(text) {
  const re = new RegExp('(' + EMAIL.replace(/[.]/g, '\\.') + '|' + PUBLISHED.replace(/[.]/g, '\\.') + ')', 'g');
  return text.split(re).map((part) => {
    if (part === EMAIL) {
      return '<a class="text-link" href="mailto:' + EMAIL + '">' + EMAIL + '</a>';
    }
    if (part === PUBLISHED) {
      return '<a class="text-link" href="https://' + PUBLISHED + '">' + PUBLISHED + '</a>';
    }
    return escapeHtml(part);
  }).join('');
}

function policyMarkup() {
  const sections = policy.sections.map((section) => {
    const paragraphs = section.paragraphs.map((paragraph) => '<p>' + linkify(paragraph) + '</p>').join('');
    const list = section.list.length
      ? '<ul>' + section.list.map((item) => '<li>' + linkify(item) + '</li>').join('') + '</ul>'
      : '';
    const after = section.after.map((paragraph) => '<p>' + linkify(paragraph) + '</p>').join('');
    return '<h2>' + escapeHtml(section.heading) + '</h2>' + paragraphs + list + after;
  }).join('');

  return [
    '<div class="page-hero">',
    '<div class="wrap">',
    '<h1>' + escapeHtml(policy.title) + '</h1>',
    '<p class="policy-sub">' + escapeHtml(policy.subtitle) + '</p>',
    '<p class="policy-line">' + escapeHtml(policy.operator) + '</p>',
    '<p class="policy-line">' + escapeHtml(policy.effective) + '</p>',
    '</div>',
    '</div>',
    '<div class="page">',
    '<div class="wrap prose">',
    '<p>' + linkify(policy.intro) + '</p>',
    sections,
    '</div>',
    '</div>',
  ].join('');
}

function navLink(href, label, active) {
  const cls = active ? ' class="nav-link is-active"' : ' class="nav-link"';
  return '<a' + cls + ' href="' + href + '">' + label + '</a>';
}

function siteMarkup(main) {
  const year = new Date().getFullYear();
  const socials = SOCIALS.map((pair) => {
    return '<a href="' + escapeHtml(pair[1]) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(pair[0]) + '</a>';
  }).join('');

  return [
    '<div class="site">',
    '<a class="skip-link" href="#main">Skip to content</a>',
    '<header class="site-header is-solid">',
    '<div class="header-inner">',
    '<a href="/" class="brand">',
    '<img src="/LW-icon.webp" alt="" width="46" height="46" />',
    '<span class="brand-name">LucrumWeb</span>',
    '</a>',
    '<nav class="nav-desktop" aria-label="Primary">',
    navLink('/', 'Home', false),
    navLink('/#services', 'Services', false),
    navLink('/#products', 'Products', true),
    navLink('/getstarted', 'Packages', false),
    navLink('/about', 'About', false),
    '<a class="btn btn-deep header-cta" href="/contact">Contact</a>',
    '</nav>',
    '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-menu">',
    '<span class="sr-only">Open menu</span>',
    '<span class="nav-toggle-bars" aria-hidden="true"></span>',
    '</button>',
    '</div>',
    '<nav id="site-menu" class="nav-mobile" aria-label="Mobile" hidden>',
    '<a href="/">Home</a>',
    '<a href="/#services">Services</a>',
    '<a href="/#products">Products</a>',
    '<a href="/getstarted">Packages</a>',
    '<a href="/about">About</a>',
    '<a href="/contact">Contact</a>',
    '</nav>',
    '</header>',
    '<main id="main" tabindex="-1">',
    main,
    '</main>',
    '<section class="section band contact-band" id="contact" aria-labelledby="contact-heading">',
    '<div class="wrap">',
    '<div>',
    '<p class="eyebrow">Contact</p>',
    '<h2 id="contact-heading">Tell us what you want to build.</h2>',
    '<p class="lede">A site, a campaign, or a question about an extension. The studio reads ' + EMAIL + '.</p>',
    '<p class="contact-person">',
    '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a><br />',
    '<a href="tel:' + PHONE_TEL + '">' + PHONE_DISPLAY + '</a>',
    '</p>',
    '<div class="contact-actions">',
    '<a class="btn btn-light" href="mailto:' + EMAIL + '?subject=LucrumWeb%20project%20inquiry">Email the studio</a>',
    '<a class="btn btn-ghost" href="/contact">Write a message</a>',
    '</div>',
    '</div>',
    '<div>',
    '<p class="eyebrow">Elsewhere</p>',
    '<div class="social-row">' + socials + '</div>',
    '</div>',
    '</div>',
    '</section>',
    '<footer class="site-footer">',
    '<div class="wrap footer-inner">',
    '<p>© ' + year + ' LucrumWeb</p>',
    '<nav class="footer-links" aria-label="Footer">',
    '<a href="/">Home</a>',
    '<a href="/#services">Services</a>',
    '<a href="/#products">Products</a>',
    '<a href="/getstarted">Packages</a>',
    '<a href="/about">About</a>',
    '<a href="/contact">Contact</a>',
    '<a href="/privacy">Privacy</a>',
    '<a href="/pokemon-deal-finder/privacy">Deal Finder privacy</a>',
    '</nav>',
    '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>',
    '</div>',
    '</footer>',
    '</div>',
  ].join('');
}

function rewriteHead(html) {
  const description = escapeHtml(policy.intro);
  return html
    .replace(/<title>[^<]*<\/title>/, '<title>' + escapeHtml(TITLE) + '</title>')
    .replace(/<meta name="description" content="[^"]*"/, '<meta name="description" content="' + description + '"')
    .replace(/<link rel="canonical" href="[^"]*"/, '<link rel="canonical" href="' + CANONICAL + '"')
    .replace(/<meta property="og:title" content="[^"]*"/, '<meta property="og:title" content="' + escapeHtml(TITLE) + '"')
    .replace(/<meta property="og:description" content="[^"]*"/, '<meta property="og:description" content="' + description + '"')
    .replace(/<meta property="og:url" content="[^"]*"/, '<meta property="og:url" content="' + CANONICAL + '"')
    .replace(/<meta name="twitter:title" content="[^"]*"/, '<meta name="twitter:title" content="' + escapeHtml(TITLE) + '"')
    .replace(/<meta name="twitter:description" content="[^"]*"/, '<meta name="twitter:description" content="' + description + '"')
    .replace(
      '</head>',
      '<noscript><style>.nav-desktop{display:flex!important;flex-wrap:wrap}.nav-toggle{display:none!important}</style></noscript></head>'
    );
}

function main() {
  const indexPath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error('build/index.html is missing. Run react-scripts build first.');
  }

  let html = fs.readFileSync(indexPath, 'utf8');
  html = rewriteHead(html);
  html = html.replace(/<noscript>You need to enable JavaScript to run this app\.<\/noscript>/, '');

  const root = /<div id="root">\s*<\/div>/;
  if (!root.test(html)) {
    throw new Error('Could not find an empty #root in build/index.html');
  }
  html = html.replace(root, '<div id="root">' + siteMarkup(policyMarkup()) + '</div>');

  const required = [
    'Privacy policy',
    'Pokémon Deal Finder',
    'Operator: LucrumWeb',
    'Effective 10 December 2026',
    'api.tcgdex.net',
    'pokemontcg.io',
    'pokeinvest.io',
    'www.pricecharting.com',
    '$6.99',
    '$12.99',
    'hp2mvjnid5.execute-api.us-west-1.amazonaws.com',
    'mailto:drew@lucrumweb.com',
    'https://lucrumweb.com/pokemon-deal-finder/privacy',
    'LucrumWeb does not sell personal data',
    'ExtensionPay',
    '7-day Premium trial',
  ];
  required.forEach((phrase) => {
    if (html.indexOf(phrase) === -1) {
      throw new Error('Privacy HTML is missing: ' + phrase);
    }
  });

  const targets = [
    path.join(buildDir, 'pokemon-deal-finder', 'privacy.html'),
    path.join(buildDir, 'pokemon-deal-finder', 'privacy', 'index.html'),
  ];
  targets.forEach((target) => {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  });
  console.log('Wrote Pokémon Deal Finder privacy HTML for /privacy.html and /privacy/');
}

main();
