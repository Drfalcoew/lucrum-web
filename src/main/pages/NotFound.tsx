import { Link } from 'react-router-dom';
import { usePageMeta } from '../usePageMeta';

const NotFound = () => {
  usePageMeta('Page not found | LucrumWeb', 'That page is not on LucrumWeb.', '/404');
  return (
    <div className="page">
      <div className="wrap prose">
        <h1>That page is not here.</h1>
        <p><Link to="/">Back to the home page</Link></p>
      </div>
    </div>
  );
};

export default NotFound;
