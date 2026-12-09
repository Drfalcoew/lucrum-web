import { Link } from 'react-router-dom';
import { comparison, packages } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const GetStarted = () => {
  usePageMeta(
    'Packages | LucrumWeb',
    'LucrumWeb packages for a website, video, and marketing. Premium covers the first presence. Deluxe adds AI, payments, analytics, and a wider scope. Pricing is quoted for the work.',
    '/getstarted',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Packages</p>
          <h1>Two ways to start.</h1>
          <p>Prices are quoted for the scope. They are not listed here.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap">
          <div className="package-grid">
            {packages.map((tier) => (
              <article key={tier.id} className="package-card">
                <h2>{tier.id}</h2>
                <p>{tier.summary}</p>
                <ul>
                  {tier.includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className="btn btn-deep" to={`/contact?package=${tier.id}`}>Ask about {tier.id}</Link>
              </article>
            ))}
          </div>
          <h2 id="comparison" style={{ marginTop: '3rem' }}>What is in each</h2>
          <div className="table-scroll" tabIndex={0} aria-label="Package comparison">
            <table className="compare">
              <caption className="sr-only">Premium and Deluxe features</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Premium</th>
                  <th scope="col">Deluxe</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    <td>{row.premium ? <span className="mark">Yes</span> : '—'}</td>
                    <td>{row.deluxe ? <span className="mark">Yes</span> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default GetStarted;
