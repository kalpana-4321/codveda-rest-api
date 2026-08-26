import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-card">
      <AlertCircle className="state-icon" style={{ color: "#ef4444" }} />
      <h3 className="state-title">Something went wrong</h3>
      <p className="state-desc">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="retry-btn"
          onClick={onRetry}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
        >
          <RefreshCw size={15} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
