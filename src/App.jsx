
import {
  useEffect,
  useState,
  lazy,
  Suspense
} from "react";

// Essential dashboard components
import Header from "./components/Header";
import EmptyState from "./components/EmptyState";
import CompanyOverview from "./components/CompanyOverview";
import StorySummary from "./components/StorySummary";
import FinancialCards from "./components/FinancialCards";

// Data processing utilities
import { validateData } from "./utils/validateData";
import { normalizeData } from "./utils/normalizeData";
import { analyzeFinancials } from "./utils/analyzeFinancials";
import { generateStory } from "./utils/generateStory";

// Styles
import "./App.css";

// Lazy-loaded dashboard components
const FinancialCharts = lazy(() =>
  import("./components/FinancialCharts")
);

const CompanyTimeline = lazy(() =>
  import("./components/CompanyTimeline")
);

const DataQuality = lazy(() =>
  import("./components/DataQuality")
);

const FilingExplorer = lazy(() =>
  import("./components/FilingExplorer")
);

// Reusable loading component
function SectionLoader({
  message = "Loading company insights..."
}) {
  return (
    <div
      className="section-loading-state"
      role="status"
      aria-live="polite"
    >
      <div
        className="loader"
        aria-hidden="true"
      ></div>

      <p>{message}</p>
    </div>
  );
}

// Fetch and process company filing records
async function fetchCompanyData(signal) {
  // Fetch the original FileSure dataset
  const response = await fetch(
    `${import.meta.env.BASE_URL}data/filings.json`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(
      "Unable to load the filings file."
    );
  }

  const rawData = await response.json();

  // Step 1: Validate the dataset
  const validation = validateData(rawData);

  if (!validation.isValid) {
    throw new Error(
      "The dataset has an invalid structure."
    );
  }

  // Step 2: Normalize filing records
  const normalization = normalizeData(
    validation.validFilings
  );

  // Step 3: Analyze financial performance
  const analysis = analyzeFinancials(
    normalization.normalizedFilings
  );

  // Step 4: Generate the company's story
  const story = generateStory(analysis);

  // Step 5: Return processed dashboard data
  return {
    company: rawData.company,

    originalCount: rawData.filings.length,

    filings: normalization.normalizedFilings,

    analysis,

    story,

    issues: [
      ...(normalization.issues || []),
      ...(analysis.issues || [])
    ],

    warnings: validation.warnings || []
  };
}

export default function App() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Load dataset when the application starts
  // or when the user requests a retry
  useEffect(() => {
    const controller = new AbortController();

    fetchCompanyData(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) {
          return;
        }

        setDashboard(data);
        setError("");
      })
      .catch((err) => {
        if (
          controller.signal.aborted ||
          err.name === "AbortError"
        ) {
          return;
        }

        setError(
          err.message || "Something went wrong."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    // Cancel outdated requests during cleanup
    return () => {
      controller.abort();
    };
  }, [retryCount]);

  // Retry dataset loading through a user action
  function handleRetry() {
    setLoading(true);
    setError("");
    setDashboard(null);

    setRetryCount((previousCount) =>
      previousCount + 1
    );
  }

  return (
    <>
      {/* Navigation header */}
      <Header />

      <main
        className="dashboard-container"
        id="overview"
      >
        {/* Loading state */}
        {loading ? (
          <div
            className="loading-state"
            role="status"
            aria-live="polite"
          >
            <div
              className="loader"
              aria-hidden="true"
            ></div>

            <h2>Preparing company insights</h2>

            <p>
              Analyzing company filing records...
            </p>
          </div>

        ) : error ? (

          /* Error state */
          <EmptyState
            type="error"
            message={error}
            onRetry={handleRetry}
          />

        ) : !dashboard ||
          dashboard.filings.length === 0 ? (

          /* Empty dataset state */
          <EmptyState
            title="No company filings available"
            message="The dataset does not contain usable filing records."
          />

        ) : (

          /* Main dashboard */
          <>
            {/* Page introduction */}
            <div className="page-heading">
              <span className="eyebrow">
                CORPORATE INTELLIGENCE
              </span>

              <h2>A Company's Story</h2>

              <p>
                Understand company performance, financial
                history and filing insights in one place.
              </p>
            </div>

            {/* Company identity and corporate overview */}
            <CompanyOverview
              company={dashboard.company}
              analysis={dashboard.analysis}
              filingCount={dashboard.filings.length}
            />

            {/* Company story in 60 seconds */}
            <StorySummary
              story={dashboard.story}
            />

            {/* Financial KPI cards */}
            <FinancialCards
              analysis={dashboard.analysis}
              filingCount={dashboard.filings.length}
            />

            {/* Lazy-loaded interactive financial charts */}
            <Suspense
              fallback={
                <SectionLoader
                  message="Loading financial charts..."
                />
              }
            >
              <FinancialCharts
                analysis={dashboard.analysis}
              />
            </Suspense>

            {/* Lazy-loaded company timeline */}
            <Suspense
              fallback={
                <SectionLoader
                  message="Preparing the company's journey..."
                />
              }
            >
              <CompanyTimeline
                story={dashboard.story}
                analysis={dashboard.analysis}
                filings={dashboard.filings}
              />
            </Suspense>

            {/* Lazy-loaded data quality section */}
            <Suspense
              fallback={
                <SectionLoader
                  message="Loading data quality observations..."
                />
              }
            >
              <DataQuality
                issues={dashboard.issues}
                warnings={dashboard.warnings}
                originalCount={dashboard.originalCount}
                filingCount={dashboard.filings.length}
              />
            </Suspense>

            {/* Lazy-loaded interactive Filing Explorer */}
            <Suspense
              fallback={
                <SectionLoader
                  message="Loading company filing records..."
                />
              }
            >
              <FilingExplorer
                filings={dashboard.filings}
                issues={dashboard.issues}
              />
            </Suspense>

            {/* Dataset source information */}
            <section className="source-note">
              Source: FileSure's fictional company
              filings dataset. Financial values are
              standardized to lakhs before analysis.
            </section>
          </>
        )}
      </main>

      {/* Application footer */}
      <footer className="site-footer">
        CompanyStory · FileSure Take-Home Project
      </footer>
    </>
  );
}
