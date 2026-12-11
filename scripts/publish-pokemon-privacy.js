/**
 * CloudFront in front of S3 serves only real object keys.
 * A trailing slash is rewritten to index.html
 * (pokemon-deal-finder/ -> pokemon-deal-finder/index.html,
 * privacy/ -> privacy/index.html).
 * An extensionless key cannot live next to a same-named directory on disk,
 * so the deploy copies pokemon-deal-finder.html, privacy.html, and
 * dc-deal-finder.html onto those keys with an HTML content type.
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const buildDir = path.join(root, 'build');
const policy = require('../src/main/pages/pokemon/privacyPolicy.json');

const EMAIL = 'drew@lucrumweb.com';
const PUBLISHED = 'lucrumweb.com/pokemon-deal-finder/privacy';
const PRIVACY_CANONICAL = 'https://lucrumweb.com/pokemon-deal-finder/privacy';
const PRIVACY_TITLE = 'Privacy policy | Pokémon Deal Finder';
const PRODUCT_CANONICAL = 'https://lucrumweb.com/pokemon-deal-finder';
const PRODUCT_TITLE = 'Pokémon Deal Finder | LucrumWeb';
const PRODUCT_DESCRIPTION = 'Pokémon Deal Finder shows estimated value, profit after eBay fees and shipping, and a deal score on Pokémon TCG listings. Free, Basic, and Premium plans for Chrome and Firefox. New installs include a 7-day Premium trial.';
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

function rewriteHead(html, meta) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return html
    .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/<meta name="description" content="[^"]*"/, '<meta name="description" content="' + description + '"')
    .replace(/<link rel="canonical" href="[^"]*"/, '<link rel="canonical" href="' + meta.canonical + '"')
    .replace(/<meta property="og:title" content="[^"]*"/, '<meta property="og:title" content="' + title + '"')
    .replace(/<meta property="og:description" content="[^"]*"/, '<meta property="og:description" content="' + description + '"')
    .replace(/<meta property="og:url" content="[^"]*"/, '<meta property="og:url" content="' + meta.canonical + '"')
    .replace(/<meta name="twitter:title" content="[^"]*"/, '<meta name="twitter:title" content="' + title + '"')
    .replace(/<meta name="twitter:description" content="[^"]*"/, '<meta name="twitter:description" content="' + description + '"')
    .replace(
      '</head>',
      '<noscript><style>.nav-desktop{display:flex!important;flex-wrap:wrap}.nav-toggle{display:none!important}</style></noscript></head>'
    );
}

function readStoreUrls() {
  const source = fs.readFileSync(path.join(root, 'src/main/data.ts'), 'utf8');
  const block = source.match(/pokemonDealFinder:\s*\{([\s\S]*?)\n {2}\}/);
  if (!block) {
    throw new Error('STORE_URLS.pokemonDealFinder is missing from src/main/data.ts');
  }
  function pick(key) {
    const match = block[1].match(new RegExp(key + ":\\s*'([^']+)'"));
    if (!match) {
      throw new Error('STORE_URLS.pokemonDealFinder.' + key + ' is empty');
    }
    return match[1];
  }
  return { chrome: pick('chrome'), firefox: pick('firefox') };
}

function readDcStoreUrl() {
  const source = fs.readFileSync(path.join(root, 'src/main/data.ts'), 'utf8');
  const block = source.match(/dcDealFinder:\s*\{([\s\S]*?)\n {2}\}/);
  if (!block) {
    throw new Error('STORE_URLS.dcDealFinder is missing from src/main/data.ts');
  }
  const match = block[1].match(/chrome:\s*'([^']+)'/);
  if (!match) {
    throw new Error('STORE_URLS.dcDealFinder.chrome is empty');
  }
  return match[1];
}

function storeButtons(urls) {
  function button(href, name) {
    return '<a class="store-btn" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"><strong>' + escapeHtml(name) + '</strong><small>Open listing</small></a>';
  }
  return '<div class="store-row">' + button(urls.chrome, 'Chrome Web Store') + button(urls.firefox, 'Firefox Add-ons') + '</div>';
}

function productMarkup(urls) {
  return [
    '<div class="page-hero">',
    '<div class="wrap">',
    '<p class="eyebrow">Browser extension</p>',
    '<h1 id="product-title">Pokémon Deal Finder</h1>',
    '<p class="policy-sub">On eBay Pokémon TCG listings, see the estimated market value, the profit after fees and shipping, and a deal score before you decide.</p>',
    storeButtons(urls),
    '<p class="policy-line">Available on the Chrome Web Store and Firefox Add-ons. A new install includes 7 days of Premium.</p>',
    '</div>',
    '</div>',
    '<div class="page">',
    '<div class="wrap prose">',
    '<h2>The numbers, on the listing.</h2>',
    '<ul>',
    '<li>Estimated value, profit after the eBay fee and shipping you set, and a deal score.</li>',
    '<li>Free is 5 card checks a day. Basic is $6.99 a month. Premium is $12.99 a month and adds deal alerts.</li>',
    '</ul>',
    '<p>Alert email is sent from <a href="mailto:alerts@lucrumweb.com">alerts@lucrumweb.com</a> only if you opt in. <a href="/pokemon-deal-finder/privacy">Read the privacy policy</a>.</p>',
    storeButtons(urls),
    '</div>',
    '</div>',
  ].join('');
}

function documentFrom(shell, meta, mainInner) {
  let html = rewriteHead(shell, meta);
  html = html.replace(/<noscript>You need to enable JavaScript to run this app\.<\/noscript>/, '');
  const rootMarkup = /<div id="root">\s*<\/div>/;
  if (!rootMarkup.test(html)) {
    throw new Error('Could not find an empty #root in build/index.html');
  }
  return html.replace(rootMarkup, '<div id="root">' + siteMarkup(mainInner) + '</div>');
}

function writePages(html, targets) {
  targets.forEach((target) => {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  });
}

function main() {
  const indexPath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error('build/index.html is missing. Run react-scripts build first.');
  }

  const shell = fs.readFileSync(indexPath, 'utf8');
  const urls = readStoreUrls();
  const privacyHtml = documentFrom(shell, {
    title: PRIVACY_TITLE,
    description: policy.intro,
    canonical: PRIVACY_CANONICAL,
  }, policyMarkup());

  const privacyRequired = [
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
  privacyRequired.forEach((phrase) => {
    if (privacyHtml.indexOf(phrase) === -1) {
      throw new Error('Privacy HTML is missing: ' + phrase);
    }
  });

  writePages(privacyHtml, [
    path.join(buildDir, 'pokemon-deal-finder', 'privacy.html'),
    path.join(buildDir, 'pokemon-deal-finder', 'privacy', 'index.html'),
  ]);
  console.log('Wrote Pokémon Deal Finder privacy HTML for /privacy.html and /privacy/');

  const productHtml = documentFrom(shell, {
    title: PRODUCT_TITLE,
    description: PRODUCT_DESCRIPTION,
    canonical: PRODUCT_CANONICAL,
  }, productMarkup(urls));

  const productRequired = [
    '<title>' + PRODUCT_TITLE + '</title>',
    '<link rel="canonical" href="' + PRODUCT_CANONICAL + '"',
    '<meta property="og:url" content="' + PRODUCT_CANONICAL + '"',
    urls.chrome,
    urls.firefox,
    'target="_blank"',
    'rel="noopener noreferrer"',
    'Chrome Web Store',
    'Firefox Add-ons',
    'href="/pokemon-deal-finder/privacy"',
    '$6.99',
    '$12.99',
  ];
  productRequired.forEach((phrase) => {
    if (productHtml.indexOf(phrase) === -1) {
      throw new Error('Product HTML is missing: ' + phrase);
    }
  });

  writePages(productHtml, [
    path.join(buildDir, 'pokemon-deal-finder.html'),
    path.join(buildDir, 'pokemon-deal-finder', 'index.html'),
  ]);
  console.log('Wrote Pokémon Deal Finder HTML for /pokemon-deal-finder and /pokemon-deal-finder/');

  const dcUrl = readDcStoreUrl();
  const dcTitle = 'DC Deal Finder | LucrumWeb';
  const dcCanonical = 'https://lucrumweb.com/dc-deal-finder';
  const dcDescription = 'DC Deal Finder is a used car deal finder for Facebook Marketplace and OfferUp, with a profit meter, dealer blocking, and seller risk. It also checks vehicles, phones, computers, and electronics.';
  const dcButton = '<a class="store-btn" href="' + escapeHtml(dcUrl) + '" target="_blank" rel="noopener noreferrer"><strong>Chrome Web Store</strong><small>Open listing</small></a>';
  const dcMarkup = [
    '<div class="page-hero">',
    '<div class="wrap">',
    '<p class="eyebrow">Used car deal finder</p>',
    '<h1 id="product-title">DC Deal Finder</h1>',
    '<p class="policy-sub">On Facebook Marketplace and OfferUp, check a used car with a profit meter, dealer blocking, and seller risk. The same check covers vehicles, phones, computers, and electronics.</p>',
    '<div class="store-row">' + dcButton + '</div>',
    '<p class="policy-line">The Chrome Web Store listing offers in-app purchases. Pricing is on the store page.</p>',
    '<img src="/products/dc-deal-finder.png" alt="DC Deal Finder promo with a sports coupe and a profit meter for Marketplace and OfferUp." width="880" height="560" />',
    '<p class="policy-line">Profit meter, dealer blocking, and seller risk on Marketplace and OfferUp.</p>',
    '</div>',
    '</div>',
    '<div class="page">',
    '<div class="wrap prose">',
    '<h2>What the listing includes</h2>',
    '<ul>',
    '<li>Profit meter on the Facebook Marketplace or OfferUp listing.</li>',
    '<li>Dealer blocking.</li>',
    '<li>Seller risk.</li>',
    '</ul>',
    '<p>Vehicles, phones, computers, and electronics. <a href="' + escapeHtml(dcUrl) + '" target="_blank" rel="noopener noreferrer">Open the Chrome Web Store listing</a>.</p>',
    '</div>',
    '</div>',
  ].join('');
  const dcHtml = documentFrom(shell, {
    title: dcTitle,
    description: dcDescription,
    canonical: dcCanonical,
  }, dcMarkup);
  const dcRequired = [
    '<title>' + dcTitle + '</title>',
    '<link rel="canonical" href="' + dcCanonical + '"',
    '<meta property="og:url" content="' + dcCanonical + '"',
    dcUrl,
    'target="_blank"',
    'rel="noopener noreferrer"',
    'Chrome Web Store',
    'DC Deal Finder',
    'Used car deal finder',
    'Facebook Marketplace',
    'OfferUp',
    'profit meter',
    'dealer blocking',
    'seller risk',
    'phones, computers, and electronics',
    '/products/dc-deal-finder.png',
    'in-app purchases',
  ];
  dcRequired.forEach((phrase) => {
    if (dcHtml.indexOf(phrase) === -1) {
      throw new Error('DC Deal Finder HTML is missing: ' + phrase);
    }
  });
  writePages(dcHtml, [
    path.join(buildDir, 'dc-deal-finder.html'),
    path.join(buildDir, 'dc-deal-finder', 'index.html'),
  ]);
  console.log('Wrote DC Deal Finder HTML for /dc-deal-finder and /dc-deal-finder/');
}

main();
