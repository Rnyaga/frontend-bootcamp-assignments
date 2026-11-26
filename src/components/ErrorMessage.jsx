export default function ErrorMessage({ message }) {
  return (
    <div className="notice error" role="alert">
      <strong>Something went wrong.</strong>
      <p>{message || 'Please check your connection and try again.'}</p>
    </div>
  );
}
