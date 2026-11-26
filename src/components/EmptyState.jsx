export default function EmptyState({ icon = '🔎', title, children }) {
  return (
    <div className="notice empty">
      <div className="empty-icon" aria-hidden="true">{icon}</div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
