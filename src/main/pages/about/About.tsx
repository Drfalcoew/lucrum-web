import { Link } from 'react-router-dom';
import { usePageMeta } from '../../usePageMeta';

const stories = [
  {
    title: 'Who we are',
    image: '/about/about_us_office.webp',
    alt: 'Illustration of two people at computers, with charts floating around the desks.',
    dark: true,
    copy: 'LucrumWeb is a small advertising and marketing firm based in California. We design and build websites, produce video, and shape the campaigns around them. The team stays small on purpose: you work with the people doing the work.',
  },
  {
    title: 'What we are here for',
    image: '/about/digital_marketing_2.webp',
    alt: 'Illustration of a laptop surrounded by charts, an envelope, a target, and a megaphone.',
    dark: false,
    copy: 'Make a business easier to understand and easier to choose. We focus on the site, the story, and the follow-through. We do not promise a revenue number. We promise finished work with a clear scope.',
  },
  {
    title: 'What that looks like',
    image: '/about/services.webp',
    alt: 'Illustration of a phone, a megaphone, a target, and a magnifying glass.',
    dark: false,
    copy: 'Web development, video, AI where it actually helps, and support after launch. The same shop builds its own browser extensions. Pokémon Deal Finder is the first one on the site.',
  },
];

const About = () => {
  usePageMeta(
    'About LucrumWeb',
    'LucrumWeb is a small California advertising and marketing firm. We build websites, produce video, and ship our own browser tools.',
    '/about',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1>A small firm in California.</h1>
          <p>Websites, video, and the promotion around them. Plus the tools we build for ourselves.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap">
          {stories.map((story) => (
            <article className="story" key={story.title}>
              <figure className={story.dark ? 'story-figure' : 'story-figure light'}>
                <img src={story.image} alt={story.alt} loading="lazy" />
              </figure>
              <div className="story-copy">
                <h2>{story.title}</h2>
                <p className="lede">{story.copy}</p>
              </div>
            </article>
          ))}
          <p>
            <Link className="text-link" to="/#services">See the services</Link>
            {' · '}
            <Link className="text-link" to="/pokemon-deal-finder">Pokémon Deal Finder</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
