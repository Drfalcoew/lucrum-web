import { Fragment } from 'react';
import policy from './privacyPolicy.json';
import { usePageMeta } from '../../usePageMeta';

const EMAIL = 'drew@lucrumweb.com';
const PUBLISHED = 'lucrumweb.com/pokemon-deal-finder/privacy';

function RichText({ text }: { text: string }) {
  const re = new RegExp(`(${EMAIL}|${PUBLISHED.replace(/\./g, '\\.')})`, 'g');
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, index) => {
        if (part === EMAIL) {
          return (
            <a key={index} className="text-link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          );
        }
        if (part === PUBLISHED) {
          return (
            <a key={index} className="text-link" href={`https://${PUBLISHED}`}>
              {PUBLISHED}
            </a>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

const PokemonPrivacy = () => {
  usePageMeta(
    'Privacy policy | Pokémon Deal Finder',
    policy.intro,
    '/pokemon-deal-finder/privacy',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <h1>{policy.title}</h1>
          <p className="policy-sub">{policy.subtitle}</p>
          <p className="policy-line">{policy.operator}</p>
          <p className="policy-line">{policy.effective}</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap prose">
          <p>
            <RichText text={policy.intro} />
          </p>
          {policy.sections.map((section) => (
            <Fragment key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.list.length > 0 && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              )}
              {section.after.map((paragraph) => (
                <p key={paragraph}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </>
  );
};

export default PokemonPrivacy;
