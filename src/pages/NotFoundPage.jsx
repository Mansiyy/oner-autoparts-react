import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page not-found-page">
      <div className="empty-state">
        <h1>Page not found</h1>
        <p>The screen does not exist in this mini application.</p>
        <Link className="primary-button" to="/catalog">
          Back to catalog
        </Link>
      </div>
    </section>
  );
}
