
# CompanyStory

### Turning corporate filings into meaningful business insights

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF)
![Tests](https://img.shields.io/badge/Tests-37%2F37%20Passed-brightgreen)
![Lint](https://img.shields.io/badge/Lint-0%20Errors-brightgreen)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)

CompanyStory is a responsive corporate intelligence dashboard developed as part of the FileSure AI Builder Intern take-home project.

It transforms raw company filing records into a clear, interactive and understandable business story, enabling users to understand a company's financial performance, corporate history and data reliability without manually reviewing every filing.

---

## Live Demo

CompanyStory is successfully deployed on Vercel and publicly accessible.

| Resource | Link |
|---|---|
| Live Application | [Open CompanyStory](https://company-story-theta.vercel.app) |
| Source Code | [GitHub Repository](https://github.com/aarya17-tech/company-story) |
| AI Usage Documentation | [AI_USAGE.md](./AI_USAGE.md) |

The live application requires no installation, login, API keys or additional configuration for reviewers.

Public accessibility has been verified using Google Chrome Incognito mode.

---

## Project Status

| Verification | Status |
|---|---|
| Application development | Completed |
| Data validation and normalization | Completed |
| Financial analysis | Completed |
| Company story generation | Completed |
| Automated tests | 37/37 passed |
| Lint checks | 0 errors and 0 warnings |
| Production build | Successful |
| GitHub repository | Published |
| Vercel production deployment | Successful |
| GitHub-Vercel integration | Connected |
| Public website accessibility | Verified |
| Manual production testing | Completed |
| Automatic redeployment verification | Pending |

---

## Project Objective

Corporate filings contain valuable business information, but their raw structure can make interpretation difficult.

CompanyStory addresses this problem by converting structured filing records into:

- A company story that can be understood in 60 seconds.
- Year-by-year financial and corporate insights.
- Interactive revenue and profitability visualizations.
- Transparent data quality observations.
- Searchable and traceable source filing records.

The application prioritizes clarity, accuracy and transparency over unsupported assumptions.

The primary objective is not simply to visualize financial data, but to help a business owner understand what happened to a company, how its financial performance changed and which information requires further verification.

---

## Demo Company

**Tarangini Packaging Private Limited**

The application uses the fictional company dataset supplied by FileSure for this take-home assignment.

### Financial and Filing Overview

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

These figures represent the supplied fictional dataset and should not be interpreted as independently verified financial statements.

---

## Key Features

### 1. Company Overview

Provides a centralized company profile containing:

- Company identity.
- Reporting period.
- Filing count.
- Financial coverage.
- Latest reported financial performance.

This section helps users understand the company before exploring its detailed financial history.

### 2. Company Story in 60 Seconds

Automatically generates a concise business narrative based on processed financial records.

The story highlights:

- Long-term revenue growth.
- Latest reported profitability.
- Historical business losses.
- Missing financial accounts.
- Unusual reported financial figures.

The narrative uses deterministic JavaScript logic rather than generating unsupported financial conclusions.

### 3. Financial Dashboard

Displays important financial indicators:

- Latest reported revenue.
- Latest reported profit.
- Profit margin.
- Unique filing count.

Financial values are presented in understandable Indian currency units.

### 4. Interactive Financial Charts

Visualizes annual revenue and profit or loss using interactive charts.

Features include:

- Historical revenue visualization.
- Profit and loss visualization.
- Interactive financial tooltips.
- Year-by-year financial comparisons.
- Visual identification of unusual financial observations.

Missing financial records are displayed as gaps rather than zero values.

Unusual figures and uncertain comparisons are distinguished from regular financial observations.

### 5. Company Timeline

Presents the company's financial and corporate journey in chronological order.

Users can filter the timeline by:

- All financial years.
- Years requiring attention.
- Loss-making years.
- Corporate events.

Filing references provide traceability to the underlying source records.

The timeline includes all nine financial years, including periods where financial information is unavailable.

### 6. Data Quality and Reliability

Explains how the original dataset was processed and identifies records requiring further verification.

The application handles:

- Duplicate filing records.
- Inconsistent date formats.
- Different financial reporting units.
- Revised financial accounts.
- Missing financial years.
- Suspicious financial figures.
- Loan chronology inconsistencies.

Original suspicious financial values are retained rather than silently corrected.

#### Dataset Processing Results

| Metric | Count |
|---|---:|
| Original filings | 19 |
| Unique filings | 18 |
| Duplicate records removed | 1 |
| Data quality warnings | 4 |
| Processing notes | 4 |

The application follows a transparency-first approach to financial data interpretation.

### 7. Interactive Filing Explorer

Allows users to explore the filing records behind the company's story.

Features include:

- Search by filing ID, form or financial year.
- Filter by filing type.
- Chronological sorting.
- Filter records requiring attention.
- Expandable filing details.
- Original reported values.
- Processing observations.
- Reset filters.

This section enables users to investigate the source records supporting the dashboard's financial observations.

### 8. Responsive User Interface

The dashboard adapts to desktop and mobile screen sizes.

The interface uses:

- Consistent typography.
- Responsive layouts.
- Accessible status indicators.
- Reusable components.
- Clear navigation.
- Financial information hierarchy.
- Loading and error states.

### 9. Error and Empty State Handling

The application provides dedicated interface states for:

- Dataset loading.
- Invalid dataset structures.
- Failed dataset requests.
- Empty filing records.
- Retry operations.

These states improve reliability and prevent users from encountering unexplained blank screens.

---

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
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Production hosting and deployment |
| ChatGPT | AI-assisted development |

---

## Application Architecture

The application separates data processing from presentation to improve maintainability, reliability and testability.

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

### Architectural Approach

The application follows a modular architecture consisting of:

1. Data source layer.
2. Validation layer.
3. Normalization layer.
4. Financial analysis layer.
5. Story generation layer.
6. User interface layer.

Each processing stage has a specific responsibility, making the application easier to understand, maintain and test.

---

## Project Structure

```text
company-story/
|
|-- public/
|   |-- data/
|       |-- filings.json
|
|-- src/
|   |-- assets/
|   |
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
|-- .gitignore
|-- .oxlintrc.json
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- README.md
|-- AI_USAGE.md
```

---

## Data Processing Pipeline

### Step 1: Validation

The dataset is checked before processing to identify invalid structures and unusable filing records.

The validation layer helps prevent malformed data from affecting financial calculations and dashboard rendering.

### Step 2: Normalization

Financial units and date formats are standardized.

Financial values are converted to lakhs for consistent analysis, while original reported values remain available for reference.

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

Growth calculations are not presented as consecutive year-on-year comparisons when the previous year's financial accounts are missing.

### Step 4: Story Generation

The financial analysis is converted into a readable company narrative using deterministic JavaScript logic.

This approach makes the generated insights reproducible and traceable to the supplied dataset.

### Step 5: Visualization

The processed data is presented through:

- Financial cards.
- Interactive charts.
- Company timelines.
- Data quality observations.
- Filing references.

---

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

These decisions ensure that the application communicates uncertainty instead of creating misleading conclusions.

### Transparency Before Assumptions

CompanyStory does not attempt to reconstruct missing financial information or silently modify suspicious values.

Instead, it presents the available information, explains its limitations and highlights records that require additional verification.

---

## Financial Calculation Methodology

### Profit Margin

```text
Profit Margin (%) = (Profit / Revenue) × 100
```

### Revenue Growth

```text
Revenue Growth (%) =
((Current Revenue - Previous Revenue) / Previous Revenue) × 100
```

### Revenue Growth Multiple

```text
Revenue Growth Multiple =
Latest Reported Revenue / Initial Reported Revenue
```

### Financial Unit Standardization

```text
1 lakh = 100,000 rupees
1 crore = 100 lakhs
```

All financial calculations use standardized units to avoid incorrect comparisons between filing records.

Missing or invalid values are handled separately rather than being automatically treated as zero.

---

## Installation and Setup

The deployed application can be accessed directly without installation:

https://company-story-theta.vercel.app

For local development, follow the instructions below.

### Prerequisites

- Node.js compatible with the installed Vite version.
- npm.
- Git.
- A modern web browser.

### Step 1: Clone the Repository

```bash
git clone https://github.com/aarya17-tech/company-story.git
```

### Step 2: Open the Project Directory

```bash
cd company-story
```

### Step 3: Install Dependencies

```bash
npm ci
```

Alternatively:

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development URL is:

```text
http://localhost:5173
```

### Step 5: Create Production Build

```bash
npm run build
```

The production-ready files are generated in the `dist` folder.

### Step 6: Preview Production Build

```bash
npm run preview
```

The default production preview URL is:

```text
http://localhost:4173
```

No environment variables, database configuration or external API credentials are required for the current demonstration application.

---

## Testing and Quality Assurance

The project includes 37 automated tests covering data validation, normalization, financial calculations, anomaly detection and story generation.

### Run Automated Tests

```bash
node --test tests/data.test.js
```

### Verified Test Results

| Metric | Result |
|---|---:|
| Total tests | 37 |
| Passed | 37 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |
| Pass rate | 100% |

### Test Coverage Areas

The automated tests verify important application behavior, including:

- Dataset validation.
- Duplicate filing handling.
- Financial unit normalization.
- Revised financial accounts.
- Revenue calculations.
- Profit calculations.
- Profit margin calculations.
- Missing financial periods.
- Suspicious financial figures.
- Loan chronology inconsistencies.
- Empty financial input.
- Invalid financial input.
- Business loss identification.
- Company story generation.
- Financial timeline completeness.

### Static Code Quality

Run the lint checks:

```bash
npm run lint
```

Verified lint results:

| Metric | Result |
|---|---:|
| Errors | 0 |
| Warnings | 0 |
| Files checked | 17 |
| Lint rules applied | 104 |

### Production Build Verification

```bash
npm run build
```

The production build completed successfully.

### Manual Production Testing

The deployed application was manually reviewed using Google Chrome.

- [x] Website opens without login.
- [x] Company overview displays correctly.
- [x] Company story loads correctly.
- [x] Financial KPI cards display correctly.
- [x] Interactive financial charts work.
- [x] All nine financial years appear in the timeline.
- [x] Data quality warnings display correctly.
- [x] Filing Explorer search and filters work.
- [x] Navigation links work.
- [x] Mobile responsive layout works.
- [x] No browser console errors observed during manual testing.

Public accessibility was also verified using Chrome Incognito mode.

Manual browser verification complements the automated data tests but does not replace comprehensive browser-based end-to-end testing.

---

## Performance Optimization

The application uses React lazy loading and Suspense to split larger dashboard components into separate JavaScript bundles.

Lazy-loaded components include:

- FinancialCharts.
- CompanyTimeline.
- DataQuality.
- FilingExplorer.

Additional improvements include:

- Reusable loading states.
- Separation of data processing from UI components.
- Dedicated retry handling.
- Modular React components.
- Reduced unnecessary synchronous state updates.
- Production bundle optimization.

Code splitting resolved the original production bundle-size warning.

The architecture allows essential dashboard information to render without requiring every larger visualization component to be included in the initial JavaScript bundle.

---

## Production Deployment

CompanyStory is hosted on Vercel.

### Deployment Information

| Configuration | Value |
|---|---|
| Hosting platform | Vercel |
| Project name | company-story |
| Framework | Vite |
| Build command | npm run build |
| Output directory | dist |
| Source repository | aarya17-tech/company-story |
| Git branch | main |
| Production status | Successfully deployed |
| GitHub integration | Connected |
| Public accessibility | Verified |

### Production URL

https://company-story-theta.vercel.app

### Deployment Workflow

```mermaid
flowchart LR
    A[Local Development] --> B[Git Commit]
    B --> C[GitHub Repository]
    C --> D[Vercel Build]
    D --> E[Production Deployment]
    E --> F[Public Website]
```

The GitHub repository is connected to Vercel to support automatic deployments following future eligible commits.

The GitHub integration has been successfully configured. Automatic redeployment following a new GitHub commit remains to be verified.

### Manual Deployment

The project can also be deployed manually using the Vercel CLI.

```bash
vercel --prod
```

---

## AI-Assisted Development

AI was used as a development collaborator throughout the project.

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
- Troubleshooting Git and deployment integration.

AI-generated suggestions were reviewed through local execution, automated testing, lint checks and visual inspection.

The application does not require an external AI API at runtime. Its financial calculations and company story generation use deterministic JavaScript logic.

### AI Usage Documentation

A separate document explains the AI-assisted development process, prompting approach, implementation decisions and verification workflow.

Read the complete documentation:

[AI_USAGE.md](./AI_USAGE.md)

---

## Design Principles

The application was developed around five principles:

### 1. Clarity Over Complexity

Present corporate information in language that business owners can understand without requiring technical or financial expertise.

### 2. Transparency Over Assumptions

Clearly disclose missing information, suspicious figures and data inconsistencies.

### 3. Traceability Over Unsupported Conclusions

Allow users to explore the filing records supporting financial observations.

### 4. Reliability Over Visual Appearance Alone

Prioritize accurate data processing and meaningful financial calculations alongside interface quality.

### 5. Maintainability Through Modular Architecture

Separate validation, normalization, analysis, storytelling and presentation into reusable components.

---

## Current Limitations

- The application uses a supplied fictional company dataset.
- It does not connect to live MCA records or FileSure APIs.
- Suspicious financial figures require external verification.
- Missing financial information cannot be reconstructed without additional source records.
- Automated tests focus on data processing and story generation rather than full browser-based end-to-end testing.
- The current version focuses on a single demonstration company.
- Anomaly detection is rule-based rather than a comprehensive financial fraud detection system.

These limitations are intentionally disclosed to avoid overstating the application's capabilities.

---

## Future Improvements

Potential future enhancements include:

- Support multiple companies and uploaded datasets.
- Integrate authorized live corporate filing APIs.
- Add downloadable company reports.
- Introduce advanced financial comparisons.
- Add browser-based end-to-end tests.
- Expand configurable anomaly detection.
- Support more corporate filing formats.
- Introduce industry-level benchmarking.
- Add multilingual company summaries.
- Improve filing-level evidence navigation.
- Introduce configurable financial reporting preferences.

These features represent future possibilities and are not claimed as implemented functionality in the current version.

---

## Data Source

The source dataset was supplied by FileSure for the AI Builder Intern take-home assignment.

Tarangini Packaging Private Limited is presented as a fictional demonstration company.

The original filing dataset is available at:

[public/data/filings.json](./public/data/filings.json)

The application is intended for informational and demonstration purposes.

Financial observations are derived from the supplied dataset and do not constitute independently verified financial information.

---

## Developer

**Aarya Sambare**

Computer Science Engineering student specializing in Cloud Computing.

- GitHub: [aarya17-tech](https://github.com/aarya17-tech)
- Project: CompanyStory
- Assignment: FileSure AI Builder Intern Take-Home Project

---

## Project Submission

| Deliverable | Resource |
|---|---|
| Live application | [CompanyStory](https://company-story-theta.vercel.app) |
| Complete source code | [GitHub Repository](https://github.com/aarya17-tech/company-story) |
| Technical documentation | [README.md](./README.md) |
| AI usage documentation | [AI_USAGE.md](./AI_USAGE.md) |
| Automated tests | [data.test.js](./tests/data.test.js) |
| Original dataset | [filings.json](./public/data/filings.json) |

---

## Acknowledgment

Developed for the FileSure AI Builder Intern take-home project.

CompanyStory demonstrates how AI-assisted development, structured data processing and thoughtful interface design can transform complex corporate filings into accessible business intelligence.

The project emphasizes reliable financial interpretation, transparent handling of imperfect data and an intuitive experience for business owners.

---

**CompanyStory — From Corporate Filings to Meaningful Business Stories.**
