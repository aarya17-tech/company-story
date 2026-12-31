
import { useState } from "react";

import {
  CalendarDays,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp
} from "lucide-react";

function formatMoney(value) {
  if (!Number.isFinite(value)) {
    return "Unavailable";
  }

  const absolute = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  return absolute >= 100
    ? `${sign}₹${(absolute / 100).toFixed(2)} Cr`
    : `${sign}₹${absolute.toFixed(2)} L`;
}

function getStatus(year) {
  if (year.missing) {
    return {
      label: "Missing records",
      title: "Financial records unavailable",
      icon: Clock,
      tone: "warning"
    };
  }

  if (year.anomaly) {
    return {
      label: "Requires verification",
      title: "Unusual financial figures",
      icon: AlertTriangle,
      tone: "warning"
    };
  }

  if (year.profit < 0) {
    return {
      label: "Business loss",
      title: "Reported financial loss",
      icon: TrendingDown,
      tone: "negative"
    };
  }

  return {
    label: "Reported accounts",
    title: "Financial performance",
    icon: TrendingUp,
    tone: "positive"
  };
}

export default function CompanyTimeline({
  story,
  analysis,
  filings = []
}) {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState({});

  const years = analysis?.financialYears || [];
  const narrative = story?.timeline || [];

  const corporateEvents = filings
    .filter(filing => filing.form !== "Accounts")
    .sort((a, b) =>
      String(a.filed || "").localeCompare(
        String(b.filed || "")
      )
    );

  const visibleYears = years.filter(year => {
    if (filter === "issues") {
      return year.missing || year.anomaly;
    }

    if (filter === "losses") {
      return year.profit < 0;
    }

    return true;
  });

  function toggleYear(year) {
    setExpanded(previous => ({
      ...previous,
      [year]: !previous[year]
    }));
  }

  return (
    <section
      className="company-timeline-section"
      id="timeline"
    >
      <div className="timeline-section-heading">
        <div>
          <span className="timeline-eyebrow">
            COMPANY HISTORY
          </span>

          <h2>
            <CalendarDays size={23} />
            The company's journey
          </h2>

          <p>
            Understand how the business evolved,
            one financial year at a time.
          </p>
        </div>

        <span className="timeline-year-count">
          {years.length} financial years
        </span>
      </div>

      <div
        className="timeline-filters"
        aria-label="Filter company timeline"
      >
        {[
          ["all", "All years"],
          ["issues", "Needs attention"],
          ["losses", "Loss years"],
          ["events", "Corporate events"]
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            className={
              filter === value ? "active" : ""
            }
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {filter !== "events" ? (
        <div className="timeline-list">
          {visibleYears.length === 0 && (
            <p className="timeline-empty">
              No matching financial years found.
            </p>
          )}

          {visibleYears.map(year => {
            const status = getStatus(year);
            const StatusIcon = status.icon;

            const entry = narrative.find(
              item => item.year === year.year
            );

            const relatedIssues = (
              analysis?.issues || []
            ).filter(issue =>
              (year.filingId &&
                issue.filingId === year.filingId) ||
              issue.message?.includes(year.year)
            );

            const isExpanded = Boolean(
              expanded[year.year]
            );

            return (
              <article
                key={year.year}
                className={`timeline-entry ${status.tone}`}
              >
                <div className="timeline-marker">
                  <StatusIcon size={19} />
                </div>

                <div className="timeline-content">
                  <div className="timeline-card-top">
                    <div>
                      <span className="timeline-date">
                        FY {year.year}
                      </span>

                      <h3>{status.title}</h3>
                    </div>

                    <span
                      className={`timeline-status ${status.tone}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  <p className="timeline-description">
                    {entry?.description ||
                      "No narrative available for this year."}
                  </p>

                  {!year.missing && (
                    <div className="timeline-metrics">
                      <div>
                        <span>Revenue</span>
                        <strong>
                          {formatMoney(year.revenue)}
                        </strong>
                      </div>

                      <div>
                        <span>
                          {year.profit < 0
                            ? "Loss"
                            : "Profit"}
                        </span>

                        <strong
                          className={
                            year.profit < 0
                              ? "timeline-loss"
                              : ""
                          }
                        >
                          {formatMoney(year.profit)}
                        </strong>
                      </div>

                      <div>
                        <span>Profit margin</span>

                        <strong>
                          {Number.isFinite(year.margin)
                            ? `${year.margin.toFixed(2)}%`
                            : "Unavailable"}
                        </strong>
                      </div>
                    </div>
                  )}

                  {relatedIssues.map((issue, index) => (
                    <div
                      className="timeline-issue"
                      key={`${issue.type}-${index}`}
                    >
                      <AlertTriangle size={16} />

                      <div>
                        <strong>{issue.message}</strong>
                        <p>{issue.action}</p>
                      </div>
                    </div>
                  ))}

                  {year.filingId && (
                    <>
                      <button
                        type="button"
                        className="timeline-source-button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          toggleYear(year.year)
                        }
                      >
                        <FileText size={15} />

                        Filing reference: {year.filingId}

                        {isExpanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="timeline-source-details">
                          {filings
                            .filter(
                              filing =>
                                filing.id === year.filingId
                            )
                            .map((filing, index) => (
                              <div key={index}>
                                <p>
                                  <strong>Filing ID:</strong>{" "}
                                  {filing.id}
                                </p>

                                <p>
                                  <strong>Form:</strong>{" "}
                                  {filing.form}
                                </p>

                                <p>
                                  <strong>Filed on:</strong>{" "}
                                  {filing.filed}
                                </p>

                                <p>
                                  <strong>Original unit:</strong>{" "}
                                  {filing.unit || "Unavailable"}
                                </p>

                                <p>
                                  <strong>Reported revenue:</strong>{" "}
                                  {filing.revenue ?? "Unavailable"}
                                </p>

                                <p>
                                  <strong>Reported profit:</strong>{" "}
                                  {filing.profit ?? "Unavailable"}
                                </p>
                              </div>
                            ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="timeline-list">
          {corporateEvents.length === 0 && (
            <p className="timeline-empty">
              No corporate events are available.
            </p>
          )}

          {corporateEvents.map((filing, index) => (
            <article
              className="timeline-entry neutral"
              key={`${filing.id}-${index}`}
            >
              <div className="timeline-marker">
                <FileText size={19} />
              </div>

              <div className="timeline-content">
                <span className="timeline-date">
                  {filing.filed || "Date unavailable"}
                </span>

                <h3>{filing.form}</h3>

                <p className="timeline-description">
                  A {filing.form} record appears in
                  the company's filing history.
                </p>

                <span className="timeline-reference">
                  Filing reference: {filing.id}
                </span>

                <details className="timeline-source-details">
                  <summary>View filing details</summary>

                  {Object.entries(filing)
                    .filter(([key]) =>
                      !["id", "form", "filed"].includes(key)
                    )
                    .map(([key, value]) => (
                      <p key={key}>
                        <strong>
                          {key.replaceAll("_", " ")}:
                        </strong>{" "}
                        {value === null
                          ? "Unavailable"
                          : typeof value === "object"
                            ? JSON.stringify(value)
                            : String(value)}
                      </p>
                    ))}
                </details>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="timeline-disclaimer">
        This timeline is generated from the supplied
        fictional filing records. Missing or unusual
        information is disclosed rather than inferred.
      </p>
    </section>
  );
}
