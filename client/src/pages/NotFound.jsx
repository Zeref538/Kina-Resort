import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="section" style={{ paddingTop: 200, minHeight: '80vh', textAlign: 'center' }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="section-title">This path leads off the island</h1>
        <p className="section-sub" style={{ margin: '0 auto' }}>The page you're after doesn't exist — but the cove does.</p>
        <div style={{ marginTop: 36 }}>
          <Link to="/" className="btn gold">Back to Solmara</Link>
        </div>
      </div>
    </main>
  );
}
