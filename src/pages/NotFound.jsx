import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFound() {
  return (
    <EmptyState icon="🌪️" title="404 – Page not found">
      <p>The page you're looking for blew away.</p>
      <Link to="/" className="btn-link">Go home</Link>
    </EmptyState>
  );
}
