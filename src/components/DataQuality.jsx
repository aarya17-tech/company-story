
import { useState } from "react";

import {
  ShieldCheck,
  AlertTriangle,
  Info,
  FileText,
  Database,
  CheckCircle2
} from "lucide-react";

const ISSUE_LABELS = {
  "unit-conversion": "Financial unit conversion",
  "date-format": "Date standardization",
  "duplicate": "Duplicate filing",
  "conflicting-id": "Conflicting filing records",
  "revised-accounts": "Revised financial accounts",
  "missing-year": "Missing financial year",
  "financial-anomaly": "Unusual financial figures",
  "loan-chronology": "Loan chronology inconsistency"
};

export default function DataQuality({
  issues = [],
  warnings = [],
  originalCount = 0,
  filingCount = 0
}) {
  const [filter, setFilter] = useState("all");

  const validationWarnings = warnings.map(
    (warning) => ({
      type: "validation-warning",
      severity: "warning",
      filingId:
        typeof warning === "object"
          ? warning?.filingId ?? null
          : null,
      message:
        typeof warning === "string"
          ? warning
          : warning?.message ||
            "A validation warning was reported.",
      action:
        warning?.action ||
        "Review the original filing records."
    })
  );

  const allIssues = [
    ...issues,
    ...validationWarnings
  ];

  const warningCount = allIssues.filter(
    (issue) =>
      issue.severity === "warning" ||
      issue.severity === "error"
  ).length;

  const infoCount = allIssues.filter(
    (issue) => issue.severity === "info"
  ).length;

  const filteredIssues = allIssues.filter(
    (issue) => {
      if (filter === "warning") {
        return (
          issue.severity === "warning" ||
          issue.severity === "error"
        );
      }

      if (filter === "info") {
        return issue.severity === "info";
      }

      return true;
    }
  );

  const stats = [
    {
      label: "Original filings",
      value: originalCount,
      icon: Database
    },
    {
      label: "Unique filings",
      value: filingCount,
      icon: FileText
    },
    {
      label: "Warnings",
      value: warningCount,
      icon: AlertTriangle,
      warning: true
    },
    {
      label: "Processing notes",
      value: infoCount,
      icon: Info
    }
  ];

  return (
    <section
      className="dq-section"
      id="data-quality"
      aria-labelledby="dq-heading"
    >
      <div className="dq-header">
        <div>
          <span className="eyebrow">
            DATA TRANSPARENCY
          </span>

          <h2 id="dq-heading">
            <ShieldCheck size={25} />
            Data quality & reliability
          </h2>

          <p>
            Understand how filing records were
            processed, which inconsistencies were
            detected and what requires verification.
          </p>
        </div>
      </div>

      <div className="dq-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className={`dq-stat ${
                stat.warning
                  ? "dq-stat-warning"
                  : ""
              }`}
              key={stat.label}
            >
              <Icon size={21} />

              <span>{stat.label}</span>

              <strong>{stat.value}</strong>
            </div>
          );
        })}
      </div>

      <div className="dq-principle">
        <ShieldCheck size={22} />

        <div>
          <strong>
            Transparency before assumptions
          </strong>

          <p>
            Financial units and date formats are
            standardized for analysis. Missing
            information is not treated as zero,
            and suspicious reported values are
            retained rather than silently corrected.
          </p>
        </div>
      </div>

      <div
        className="dq-filters"
        aria-label="Filter data quality observations"
      >
        {[
          {
            value: "all",
            label: `All observations (${allIssues.length})`
          },
          {
            value: "warning",
            label: `Warnings (${warningCount})`
          },
          {
            value: "info",
            label: `Processing notes (${infoCount})`
          }
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            className={
              filter === option.value
                ? "dq-filter active"
                : "dq-filter"
            }
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div
        className="dq-issues"
        aria-live="polite"
      >
        {filteredIssues.length === 0 ? (
          <div className="dq-empty">
            <CheckCircle2 size={30} />

            <h3>No observations in this category</h3>

            <p>
              No matching data quality issues
              were reported.
            </p>
          </div>
        ) : (
          filteredIssues.map((issue, index) => {
            const isWarning =
              issue.severity === "warning" ||
              issue.severity === "error";

            const Icon = isWarning
              ? AlertTriangle
              : Info;

            return (
              <article
                key={`${issue.type}-${issue.filingId}-${index}`}
                className={`dq-issue ${
                  isWarning
                    ? "dq-warning"
                    : "dq-info"
                }`}
              >
                <div className="dq-issue-icon">
                  <Icon size={21} />
                </div>

                <div className="dq-issue-content">
                  <div className="dq-issue-title">
                    <h3>
                      {ISSUE_LABELS[issue.type] ||
                        "Data validation observation"}
                    </h3>

                    <span className="dq-badge">
                      {issue.severity === "error"
                        ? "Error"
                        : isWarning
                          ? "Needs attention"
                          : "Processing note"}
                    </span>
                  </div>

                  <p>{issue.message}</p>

                  {issue.filingId && (
                    <span className="dq-reference">
                      <FileText size={14} />
                      Filing reference: {issue.filingId}
                    </span>
                  )}

                  {issue.action && (
                    <div className="dq-action">
                      <strong>Handling: </strong>
                      {issue.action}
                    </div>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="dq-footer">
        These observations are generated from the
        supplied fictional filing records. They
        identify data limitations and do not
        constitute an audit or a determination
        of financial misconduct.
      </div>
    </section>
  );
}
