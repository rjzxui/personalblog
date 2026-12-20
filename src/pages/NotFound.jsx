import { ArrowLink, useTitle } from '../components/ui.jsx';

export default function NotFound() {
  useTitle('Not found');
  return (
    <div className="wrap">
      <div className="nf">
        <h1 className="h1">404 — nothing here.</h1>
        <p className="lede">That page doesn’t exist, or it moved somewhere else.</p>
        <p style={{ marginTop: 28 }}>
          <ArrowLink to="/">Back home</ArrowLink>
        </p>
      </div>
    </div>
  );
}
