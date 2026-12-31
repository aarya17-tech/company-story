import { useMemo, useState } from "react";

import {
  FileText,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Info,
  FolderOpen,
  ArrowUpDown,
  X
} from "lucide-react";

function formatMoney(value) {
  if (value === null || value === undefined) {
    return "Unavailable";
  }

  if (!Number.isFinite(Number(value))) {
    return "Unavailable";
  }

  const amount = Number(value);
  const sign = amount < 0 ? "-" : "";
  const absolute = Math.abs(amount);

  return absolute >= 100
    ? `${sign}₹${(absolute / 100).toFixed(2)} Cr`
    : `${sign}₹${absolute.toFixed(2)} L`;
}

function formatDate(value) {
  if (!value) return "Unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  });
}

function formatValue(value) {
  if (value === null || value === undefined) {
    return "Unavailable";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

function formatLabel(key) {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, char => char.toUpperCase());
}

export default function FilingExplorer({
  filings = [],
  issues = []
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [attentionOnly, setAttentionOnly] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const categories = useMemo(() => {
    return [
      ...new Set(
        filings.map(filing => filing.form).filter(Boolean)
      )
    ].sort();
  }, [filings]);

  const filteredFilings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return filings
      .map((filing, index) => ({
        filing,
        key: `${filing.id}-${index}`
      }))
      .filter(({ filing }) => {
        const matchesSearch = JSON.stringify(filing)
          .toLowerCase()
          .includes(query);

        const matchesCategory =
          category === "all" ||
          filing.form === category;

        const hasWarning = issues.some(
          issue =>
            issue.filingId === filing.id &&
            issue.severity === "warning"
        );

        return (
          matchesSearch &&
          matchesCategory &&
          (!attentionOnly || hasWarning)
        );
      })
      .sort((a, b) => {
        const comparison = String(
          a.filing.filed || ""
        ).localeCompare(
          String(b.filing.filed || "")
        );

        return sortOrder === "oldest"
          ? comparison
          : -comparison;
      });
  }, [
    filings,
    issues,
    search,
    category,
    sortOrder,
    attentionOnly
  ]);

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSortOrder("newest");
    setAttentionOnly(false);
    setExpanded(null);
  }

  return (
    <section
      className="filing-explorer"
      id="filings"
    >
      <div className="filing-section-heading">
        <div>
          <span className="eyebrow">
            SOURCE RECORDS
          </span>

          <h2>
            <FolderOpen size={25} />
            Explore company filings
          </h2>

          <p>
            Explore the original reported values and
            filing records behind the company's story.
          </p>
        </div>

        <span className="filing-count-badge">
          {filings.length} unique filings
        </span>
      </div>

      {/* Search and filter controls */}

      <div className="filing-controls">
        <div className="filing-search">
          <Search size={18} />

          <input
            type="search"
            id="filing-search"
            name="filingSearch"
            aria-label="Search company filings"
            placeholder="Search filing ID, form or year..."
            value={search}
            onChange={event =>
              setSearch(event.target.value)
            }
          />
        </div>

        <div className="filing-select">
          <Filter size={17} />

          <select
            id="filing-type"
            name="filingType"
            aria-label="Filter filing category"
            value={category}
            onChange={event =>
              setCategory(event.target.value)
            }
          >
            <option value="all">
              All filing types
            </option>

            {categories.map(form => (
              <option key={form} value={form}>
                {form}
              </option>
            ))}
          </select>
        </div>

        <div className="filing-select">
          <ArrowUpDown size={17} />

          <select
            id="filing-sort"
            name="filingSort"
            aria-label="Sort filing records"
            value={sortOrder}
            onChange={event =>
              setSortOrder(event.target.value)
            }
          >
            <option value="newest">
              Newest first
            </option>

            <option value="oldest">
              Oldest first
            </option>
          </select>
        </div>
      </div>

      {/* Attention filter and reset controls */}

      <div className="filing-filter-row">
        <label className="filing-checkbox">
          <input
            type="checkbox"
            id="filing-attention"
            name="filingAttention"
            aria-label="Show filings requiring attention"
            checked={attentionOnly}
            onChange={event =>
              setAttentionOnly(event.target.checked)
            }
          />

          <AlertTriangle size={16} />

          Show filings requiring attention
        </label>

        <button
          type="button"
          className="filing-reset"
          onClick={resetFilters}
        >
          <X size={15} />
          Reset filters
        </button>
      </div>

      <div
        className="filing-result-count"
        aria-live="polite"
      >
        Showing {filteredFilings.length} of{" "}
        {filings.length} filing records
      </div>

      {/* Filing records */}

      <div className="filing-list">
        {filteredFilings.length === 0 ? (
          <div className="filing-empty">
            <Search size={38} />

            <h3>No matching filings</h3>

            <p>
              Try a different search or reset your
              filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredFilings.map(({ filing, key }) => {
            const filingIssues = issues.filter(
              issue => issue.filingId === filing.id
            );

            const hasWarning = filingIssues.some(
              issue => issue.severity === "warning"
            );

            const isExpanded = expanded === key;

            const isFinancial =
              filing.form === "Accounts" ||
              filing.revenue !== undefined ||
              filing.profit !== undefined;

            return (
              <article
                className={`filing-record ${
                  hasWarning ? "filing-warning" : ""
                }`}
                key={key}
              >
                <button
                  type="button"
                  className="filing-record-header"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpanded(
                      isExpanded ? null : key
                    )
                  }
                >
                  <div className="filing-record-icon">
                    <FileText size={22} />
                  </div>

                  <div className="filing-record-main">
                    <h3>
                      {filing.form || "Unknown filing"}
                    </h3>

                    <div className="filing-record-meta">
                      <span>{filing.id}</span>

                      <span>
                        {formatDate(filing.filed)}
                      </span>

                      {filing.financial_year && (
                        <span>
                          FY {filing.financial_year}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="filing-record-right">
                    {hasWarning ? (
                      <span className="filing-status warning">
                        <AlertTriangle size={14} />
                        Needs attention
                      </span>
                    ) : filingIssues.length > 0 ? (
                      <span className="filing-status info">
                        <Info size={14} />
                        Processing note
                      </span>
                    ) : (
                      <span className="filing-status normal">
                        Reported record
                      </span>
                    )}

                    {isExpanded ? (
                      <ChevronUp size={19} />
                    ) : (
                      <ChevronDown size={19} />
                    )}
                  </div>
                </button>

                {/* Expanded filing information */}

                {isExpanded && (
                  <div className="filing-details">
                    <h4>Filing information</h4>

                    <div className="filing-detail-grid">
                      {Object.entries(filing)
                        .filter(
                          ([key]) =>
                            ![
                              "revenueLakhs",
                              "profitLakhs"
                            ].includes(key)
                        )
                        .map(([key, value]) => (
                          <div
                            className="filing-detail-item"
                            key={key}
                          >
                            <span>
                              {formatLabel(key)}
                            </span>

                            <strong>
                              {formatValue(value)}
                            </strong>
                          </div>
                        ))}
                    </div>

                    {/* Standardized financial information */}

                    {isFinancial && (
                      <div className="filing-financial-details">
                        <h4>
                          Financial values for comparison
                        </h4>

                        <p>
                          Reported values are standardized
                          to a common financial unit.
                        </p>

                        <div className="filing-detail-grid">
                          <div className="filing-detail-item">
                            <span>
                              Standardized revenue
                            </span>

                            <strong>
                              {formatMoney(
                                filing.revenueLakhs
                              )}
                            </strong>
                          </div>

                          <div className="filing-detail-item">
                            <span>
                              Standardized profit / loss
                            </span>

                            <strong>
                              {formatMoney(
                                filing.profitLakhs
                              )}
                            </strong>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Data quality observations */}

                    {filingIssues.length > 0 && (
                      <div className="filing-issues">
                        <h4>
                          Data quality observations
                        </h4>

                        {filingIssues.map(
                          (issue, index) => (
                            <div
                              key={index}
                              className={`filing-issue ${
                                issue.severity === "warning"
                                  ? "warning"
                                  : "info"
                              }`}
                            >
                              {issue.severity === "warning" ? (
                                <AlertTriangle size={18} />
                              ) : (
                                <Info size={18} />
                              )}

                              <div>
                                <strong>
                                  {issue.message}
                                </strong>

                                <p>{issue.action}</p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {/* Processed JSON record */}

                    <div className="filing-raw-record">
                      <details>
                        <summary>
                          View processed JSON record
                        </summary>

                        <pre>
                          {JSON.stringify(
                            filing,
                            null,
                            2
                          )}
                        </pre>
                      </details>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Dataset transparency note */}

      <div className="filing-explorer-note">
        <Info size={17} />

        <p>
          These records are derived from FileSure's
          supplied fictional dataset. Reported financial
          values are preserved, while dates and financial
          units are standardized for analysis.
          Identical duplicate filings are counted once.
        </p>
      </div>
    </section>
  );
}