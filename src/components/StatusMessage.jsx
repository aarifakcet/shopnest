export function LoadingState({ label = 'Loading products…' }) {
  return <div className="status-card" role="status"><span className="spinner" />{label}</div>
}

export function ErrorState({ message, onRetry }) {
  return <div className="status-card error-card" role="alert"><strong>Something went wrong.</strong><span>{message}</span><button className="button button-dark" onClick={onRetry}>Try again</button></div>
}
