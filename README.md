
# CompanyStory

### Turning corporate filings into meaningful business insights

CompanyStory is a responsive corporate intelligence dashboard
developed as part of the FileSure AI Builder Intern take-home
project.

It transforms raw company filing records into a clear,
interactive and understandable business story, enabling users
to understand a company's financial performance, corporate
history and data reliability without manually reviewing every
filing.

## Project Objective

Corporate filings contain valuable business information,
but their raw structure can make interpretation difficult.

CompanyStory addresses this problem by converting structured
filing records into:

- A company story that can be understood in 60 seconds.
- Year-by-year financial and corporate insights.
- Interactive revenue and profitability visualizations.
- Transparent data quality observations.
- Searchable and traceable source filing records.

The application prioritizes clarity, accuracy and transparency
over unsupported assumptions.

## Demo Company

**Tarangini Packaging Private Limited**

The application uses the fictional company dataset supplied
by FileSure for this take-home assignment.

| Parameter | Result |
|---|---|
| Reporting period | FY 2016-17 to FY 2024-25 |
| Financial year span | 9 years |
| Original filing records | 19 |
| Unique filing records | 18 |
| Initial reported revenue | INR 18.40 lakh |
| Latest reported revenue | INR 11.25 crore |
| Latest reported profit | INR 1.02 crore |
| Latest profit margin | Approximately 9.10% |
| Revenue growth multiple | 61.1x |
| Data quality warnings | 4 |
| Processing notes | 4 |

## Key Features

### 1. Company Overview

Provides a centralized company profile containing the reporting
period, filing count, financial coverage and latest reported
financial performance.

### 2. Company Story in 60 Seconds

Automatically generates a concise business narrative based
on processed financial records.

The story highlights:

- Long-term revenue growth.
- Latest reported profitability.
- Historical business losses.
- Missing financial accounts.
- Unusual reported financial figures.

### 3. Financial Dashboard

Displays important financial indicators:

- Latest reported revenue.
- Latest reported profit.
- Profit margin.
- Unique filing count.

### 4. Interactive Financial Charts

Visualizes annual revenue and profit or loss using interactive
charts.

Missing financial records are displayed as gaps rather than
zero values.

Unusual figures and uncertain comparisons are visually
distinguished from regular financial observations.

### 5. Company Timeline

Presents the company's financial and corporate journey in
chronological order.

Users can filter the timeline by:

- All financial years.
- Years requiring attention.
- Loss-making years.
- Corporate events.

Filing references provide traceability to the underlying
source records.

### 6. Data Quality and Reliability

Explains how the original dataset was processed and identifies
records requiring further verification.

The application handles:

- Duplicate filing records.
- Inconsistent date formats.
- Different financial reporting units.
- Revised financial accounts.
- Missing financial years.
- Suspicious financial figures.
- Loan chronology inconsistencies.

Original suspicious financial values are retained rather than
silently corrected.

### 7. Interactive Filing Explorer

Allows users to explore the filing records behind the
company's story.

Features include:

- Search by filing ID, form or financial year.
- Filter by filing type.
- Chronological sorting.
- Filter records requiring attention.
- Expandable filing details.
- Original reported values.
- Processing observations.
- Reset filters.

### 8. Responsive User Interface

The dashboard adapts to desktop and mobile screen sizes.

The interface uses consistent typography, accessible status
indicators, responsive layouts and reusable components.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript | Data processing and application logic |
| Vite | Development and production build tooling |
| Recharts | Interactive financial visualizations |
| Lucide React | Interface icons |
| CSS3 | Styling and responsive layouts |
| JSON | Source filing dataset |
| Node.js Test Runner | Automated data testing |
| Oxlint | Static code quality verification |

## Application Architecture

The application separates data processing from presentation
to improve maintainability, reliability and testability.

```mermaid
flowchart TD
    A[Original Filing Dataset] --> B[Data Validation]
    B --> C[Data Normalization]
    C --> D[Financial Analysis]
    D --> E[Story Generation]
    E --> F[React Dashboard]
    D --> F
    C --> F
    F --> G[Company Overview]
    F --> H[Financial Charts]
    F --> I[Company Timeline]
    F --> J[Data Quality]
    F --> K[Filing Explorer]
```

## Project Structure

```text
company-story/
|
|-- public/
|   |-- data/
|       |-- filings.json
|
|-- src/
|   |-- components/
|   |   |-- Header.jsx
|   |   |-- EmptyState.jsx
|   |   |-- CompanyOverview.jsx
|   |   |-- StorySummary.jsx
|   |   |-- FinancialCards.jsx
|   |   |-- FinancialCharts.jsx
|   |   |-- CompanyTimeline.jsx
|   |   |-- DataQuality.jsx
|   |   |-- FilingExplorer.jsx
|   |
|   |-- utils/
|   |   |-- validateData.js
|   |   |-- normalizeData.js
|   |   |-- analyzeFinancials.js
|   |   |-- generateStory.js
|   |
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   |-- main.jsx
|
|-- tests/
|   |-- data.test.js
|
|-- package.json
|-- vite.config.js
|-- README.md
```

## Data Processing Pipeline

### Step 1: Validation

The dataset is checked before processing to identify invalid
structures and unusable filing records.

### Step 2: Normalization

Financial units and date formats are standardized.

Financial values are converted to lakhs for consistent
analysis, while original reported values remain available
for reference.

Identical duplicate records are counted only once.

### Step 3: Financial Analysis

The normalized records are analyzed to calculate:

- Annual revenue.
- Annual profit or loss.
- Profit margins.
- Revenue growth.
- Missing financial periods.
- Suspicious financial observations.

Revised accounts are selected where applicable.

Growth calculations are not presented as consecutive
year-on-year comparisons when the previous year's financial
accounts are missing.

### Step 4: Story Generation

The financial analysis is converted into a readable company
narrative using deterministic JavaScript logic.

This approach makes the generated insights reproducible and
traceable to the supplied dataset.

### Step 5: Visualization

The processed data is presented through financial cards,
charts, timelines, data quality observations and filing
references.

## Important Data Handling Decisions

| Dataset Issue | Handling Approach |
|---|---|
| Duplicate filing | Count identical records only once |
| Different financial units | Standardize values to lakhs |
| Inconsistent dates | Convert to a consistent date format |
| Revised accounts | Use the applicable revised record for analysis |
| Missing accounts | Display as unavailable, not zero |
| Suspicious financial values | Preserve and flag for verification |
| Negative profit | Present as a business loss |
| Missing previous-year accounts | Avoid misleading year-on-year comparisons |
| Loan chronology inconsistency | Flag the inconsistency without inventing an explanation |

These decisions ensure that the application communicates
uncertainty instead of creating misleading conclusions.

## Installation and Setup

### Prerequisites

- Node.js compatible with the installed Vite version.
- npm.
- A modern web browser.

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development URL is:

http://localhost:5173

### Create Production Build

```bash
npm run build
```

The production-ready files are generated in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

The default production preview URL is:

http://localhost:4173

## Testing and Quality Assurance

The project includes 37 automated tests covering data
validation, normalization, financial calculations,
anomaly detection and story generation.

Run the automated tests:

```bash
node --test tests/data.test.js
```

### Verified Test Results

| Metric | Result |
|---|---|
| Total tests | 37 |
| Passed | 37 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |
| Pass rate | 100% |

### Code Quality

Run the lint checks:

```bash
npm run lint
```

Verified lint results:

- 0 warnings.
- 0 errors.
- 17 files checked.
- 104 lint rules applied.

The production build also completed successfully.

Desktop and mobile layouts were visually reviewed using
browser developer tools.

## Performance Optimization

The application uses React lazy loading and Suspense to
split larger dashboard components into separate JavaScript
bundles.

Lazy-loaded components include:

- FinancialCharts.
- CompanyTimeline.
- DataQuality.
- FilingExplorer.

Additional improvements include:

- Reusable loading states.
- Request cancellation using AbortController.
- Separation of data processing from UI components.
- Dedicated retry handling.
- Reduced unnecessary synchronous state updates.

Code splitting resolved the original production
bundle-size warning.

## AI-Assisted Development

AI was used as a development collaborator throughout
the project.

ChatGPT assisted with:

- Understanding the assignment requirements.
- Planning the application architecture.
- Designing reusable React components.
- Developing data validation and normalization logic.
- Identifying financial edge cases.
- Generating automated test cases.
- Improving responsive layouts.
- Debugging application issues.
- Resolving React lint warnings.
- Optimizing production bundle size.
- Preparing technical documentation.

AI-generated suggestions were reviewed through local
execution, automated testing, lint checks and visual
inspection.

The application does not require an external AI API
at runtime. Its financial calculations and company story
generation use deterministic JavaScript logic.

## Design Principles

The application was developed around five principles:

1. Clarity over complexity.
2. Transparency over assumptions.
3. Traceability over unsupported conclusions.
4. Reliability over visual appearance alone.
5. Maintainability through modular architecture.

## Current Limitations

- The application uses a supplied fictional company dataset.
- It does not connect to live MCA records or FileSure APIs.
- Suspicious financial figures require external verification.
- Missing financial information cannot be reconstructed
  without additional source records.
- Automated tests focus on data processing and story
  generation rather than full browser-based end-to-end testing.

## Future Improvements

- Support multiple companies and uploaded datasets.
- Integrate authorized live corporate filing APIs.
- Add downloadable company reports.
- Introduce advanced financial comparisons.
- Add browser-based end-to-end tests.
- Expand configurable anomaly detection.
- Support more corporate filing formats.

## Data Source

The source dataset was supplied by FileSure for the
AI Builder Intern take-home assignment.

Tarangini Packaging Private Limited is presented as a
fictional demonstration company.

The application is intended for informational and
demonstration purposes.

## Acknowledgment

Developed for the FileSure AI Builder Intern take-home
project.

CompanyStory demonstrates how AI-assisted development,
structured data processing and thoughtful interface design
can transform complex corporate filings into accessible
business intelligence.
