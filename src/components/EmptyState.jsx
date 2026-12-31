import {
  FileQuestion,
  AlertCircle,
  RefreshCw
} from "lucide-react";

export default function EmptyState({
  type = "empty",
  title,
  message,
  onRetry
}) {
  const Icon =
    type === "error" ? AlertCircle : FileQuestion;

  return (
    <section
      className="empty-state"
      role={type === "error" ? "alert" : "status"}
    >
      <div className="empty-icon">
        <Icon size={36} />
      </div>

      <h2>
        {title ||
          (type === "error"
            ? "Unable to load company data"
            : "No filings available")}
      </h2>

      <p>
        {message ||
          (type === "error"
            ? "Please check the data and try again."
            : "There are no filing records to display.")}
      </p>

      {onRetry && (
        <button
          className="retry-button"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try again
        </button>
      )}
    </section>
  );
}