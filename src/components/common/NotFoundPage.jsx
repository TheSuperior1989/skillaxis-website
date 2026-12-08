import { Link } from 'react-router-dom';
import SEO from './SEO';
import './RouteError.css';

// Shown for any address that is not a page. The build writes it to dist/404.html,
// which Vercel serves with HTTP status 404 for every address that has no file.
const NotFoundPage = () => (
  <div className="route-error">
    <SEO
      title="Page Not Found"
      description="This address does not exist on the SkillAxis Dynamics website."
      noindex
    />
    <div className="route-error-card">
      <h1>Page not found</h1>
      <p>This address does not exist, or the page has moved. These are the pages people look for most.</p>
      <div className="route-error-actions">
        <Link to="/" className="btn btn-primary">Go to the home page</Link>
        <Link to="/services" className="btn btn-ghost">Services</Link>
        <Link to="/case-studies" className="btn btn-ghost">Projects</Link>
      </div>
    </div>
  </div>
);

export default NotFoundPage;
