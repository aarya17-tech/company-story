
# AI Usage Documentation

## CompanyStory — FileSure Take-Home Project

## 1. Overview

CompanyStory is a corporate intelligence dashboard developed
to transform complex company filing records into an accessible,
accurate and business-friendly narrative.

ChatGPT was used as an AI development collaborator throughout
the project, supporting requirement analysis, architecture,
implementation, debugging, testing, optimization and documentation.

The primary objective was not simply to generate code using AI,
but to use AI effectively while maintaining transparency,
financial accuracy, reliability and ownership of the implementation.

## 2. AI Tool Used

| Tool | Purpose |
|---|---|
| ChatGPT | Requirement analysis and project planning |
| ChatGPT | Application architecture and component development |
| ChatGPT | Data processing and financial analysis |
| ChatGPT | UI/UX development and responsive design |
| ChatGPT | Debugging and error resolution |
| ChatGPT | Automated test development |
| ChatGPT | Performance optimization |
| ChatGPT | Technical documentation |

The application itself does not require an external AI API,
API key or paid AI subscription to operate.

## 3. AI-Assisted Development Workflow

Rather than relying on a single prompt to generate the entire
application, the project was divided into smaller, manageable
development stages.

The workflow followed was:

1. Understand the FileSure assignment requirements.
2. Examine the supplied fictional company filing dataset.
3. Plan the application architecture.
4. Implement data validation.
5. Normalize inconsistent filing records.
6. Develop financial analysis utilities.
7. Generate a business-friendly company narrative.
8. Build reusable React components.
9. Implement interactive financial visualizations.
10. Develop the company timeline and filing explorer.
11. Implement data quality and anomaly reporting.
12. Review desktop and mobile responsiveness.
13. Develop and execute automated tests.
14. Resolve browser and lint warnings.
15. Optimize the production build.
16. Prepare technical documentation.

Each stage was developed and reviewed iteratively before
proceeding to the next stage.

## 4. Prompt Engineering Strategy

Prompts were designed around specific objectives, technical
requirements, constraints and expected outcomes.

The following examples are representative summaries of the
prompts used during development, rather than verbatim
conversation transcripts.

### Prompt 1 — Requirement Analysis and Project Planning

Analyze the FileSure take-home assignment and provide a
detailed implementation roadmap from scratch.

The application should convert company filing records into
a meaningful business story while prioritizing financial
accuracy, usability, source traceability and data transparency.

Purpose:

- Understand the assignment requirements.
- Identify essential application features.
- Establish a structured development roadmap.
- Avoid unnecessary implementation complexity.

### Prompt 2 — Application Architecture

Design a modular React application architecture that separates
data validation, normalization, financial analysis and story
generation from user interface components.

Ensure that the application is maintainable, reusable and
easy to test.

Purpose:

- Establish separation of concerns.
- Improve maintainability.
- Enable independent testing of business logic.
- Reduce unnecessary dependencies between components.

### Prompt 3 — Data Validation and Normalization

Develop JavaScript utilities to process company filing records
containing inconsistent dates, different financial units,
duplicate records and revised accounts.

Preserve the original reported values and record any
normalization decisions.

Purpose:

- Standardize financial units.
- Normalize date formats.
- Detect duplicate records.
- Handle revised financial accounts.
- Maintain source traceability.

### Prompt 4 — Financial Analysis

Implement financial analysis logic that calculates revenue,
profit, loss, profit margins and annual revenue growth.

Handle missing financial years and suspicious financial
figures without introducing unsupported assumptions.

Missing financial information must not be treated as zero.

Purpose:

- Ensure accurate financial calculations.
- Prevent misleading comparisons.
- Identify unusual reported values.
- Communicate financial uncertainty.

### Prompt 5 — Company Story Generation

Transform processed financial records into a concise,
business-friendly company narrative.

Explain the company's financial journey, major changes,
reported losses, missing accounts and important corporate
events using understandable language.

Do not invent financial facts or unsupported explanations.

Purpose:

- Make corporate records understandable to non-technical users.
- Explain financial performance in context.
- Generate reproducible insights.
- Communicate limitations clearly.

### Prompt 6 — User Interface Development

Develop a professional and responsive corporate intelligence
dashboard using React.

Include a company overview, financial summary cards,
interactive charts, chronological timeline, data quality
observations and searchable filing records.

Use consistent typography, spacing, colors and visual hierarchy.

Purpose:

- Improve the user experience.
- Present complex financial information clearly.
- Support desktop and mobile devices.
- Make original filing records easy to explore.

### Prompt 7 — Data Quality and Transparency

Design a data quality section that explains duplicate filings,
inconsistent reporting units, missing financial years,
unusual financial figures and chronology inconsistencies.

Explain how each observation was handled and provide
filing references wherever applicable.

Purpose:

- Build user trust.
- Explain data processing decisions.
- Preserve uncertainty.
- Connect insights to their underlying records.

### Prompt 8 — Automated Testing

Develop automated tests for data validation, normalization,
financial calculations, duplicate detection, revised accounts,
missing financial records, suspicious figures and story
generation.

Include normal scenarios and edge cases.

Purpose:

- Verify financial accuracy.
- Detect implementation errors.
- Prevent regressions.
- Improve application reliability.

### Prompt 9 — Browser Debugging and Accessibility

Analyze the browser developer tools warnings related to
missing form-field identifiers.

Update the affected form elements without changing the
existing filtering functionality or responsive layout.

Purpose:

- Resolve browser-reported issues.
- Improve form identification.
- Maintain existing user interactions.

### Prompt 10 — Production Performance Optimization

Analyze the Vite production bundle-size warning and optimize
the application using React lazy loading, Suspense and
component-level code splitting.

Preserve existing application functionality and visual design.

Purpose:

- Reduce the main JavaScript bundle size.
- Separate larger dashboard components.
- Improve initial application loading.
- Remove the reported large-chunk warning.

### Prompt 11 — React State Management

Analyze the React set-state-in-effect lint warning and
improve the data-loading lifecycle.

Preserve loading, error handling, retry functionality
and the existing dashboard behavior.

Purpose:

- Improve React state management.
- Avoid unnecessary synchronous state updates.
- Resolve static code quality warnings.

## 5. Important Technical Decisions

### 5.1 Missing Data Is Not Zero

The dataset contains missing financial accounts for
FY 2020-21.

Missing financial information is represented as unavailable
rather than zero.

Financial charts display a gap for the missing year.

This prevents incorrect growth calculations and misleading
conclusions about company performance.

### 5.2 Duplicate Filing Detection

The original dataset contains 19 filing records.

After duplicate removal, 18 unique filing records remain.

The identical duplicate filing S1081 is counted only once.

Both the original and unique filing counts are displayed
to maintain transparency.

### 5.3 Financial Unit Standardization

Financial values are standardized to lakhs before analysis.

This allows consistent comparisons between records reported
using different financial units.

Original reported values are preserved for reference.

The application displays financial values in lakhs or crores
where appropriate to improve readability.

### 5.4 Revised Financial Accounts

Revised financial accounts are considered when determining
the appropriate financial records for analysis.

The application selects the applicable revised filing,
including filing S1171, rather than treating every accounts
record as a separate financial year.

### 5.5 Suspicious Financial Figures

The unusually low reported financial figures for FY 2023-24
are flagged for verification.

The application does not silently correct, estimate or replace
these reported values.

Uncertain financial comparisons are visually distinguished
using amber indicators.

This approach prioritizes transparency over assumptions.

### 5.6 Deterministic Story Generation

Although AI assisted the development process, the application
does not use a generative AI API to produce financial insights
at runtime.

The company narrative is generated using deterministic
JavaScript logic based on processed filing records.

Benefits include:

- Reproducible financial insights.
- Reduced risk of hallucinated financial information.
- No external AI API dependency.
- No AI inference cost during application usage.
- Easier testing and verification.

### 5.7 Source Traceability

Financial insights and data quality observations include
filing references wherever applicable.

The filing explorer allows users to inspect the underlying
reported records.

This helps users understand where information originated
and how conclusions were derived.

### 5.8 Modular Architecture

The application separates business logic into dedicated
JavaScript utilities:

- validateData.js
- normalizeData.js
- analyzeFinancials.js
- generateStory.js

React components are responsible for presenting the processed
information and supporting user interactions.

This separation improves maintainability and testability.

## 6. How AI-Generated Output Was Verified

AI-generated suggestions were not treated as automatically
correct.

The development process included reviewing generated code,
integrating individual components, executing the application
locally and inspecting the resulting outputs.

Verification methods included:

- Local application execution using Vite.
- Inspection of financial calculations.
- Review of original and normalized filing information.
- Browser developer tools inspection.
- Desktop layout verification.
- Mobile responsive layout verification.
- Interactive filing search and filter checks.
- Automated Node.js tests.
- Static code quality checks using Oxlint.
- Production build verification.
- Production preview inspection.

Errors and warnings identified during development were
provided as additional context for subsequent AI prompts.

## 7. Financial Output Verification

The following results were displayed by the application
and reviewed during development.

| Metric | Application Result |
|---|---|
| Company | Tarangini Packaging Private Limited |
| Reporting period | FY 2016-17 to FY 2024-25 |
| Financial years covered | 9 |
| Original filing records | 19 |
| Unique filing records | 18 |
| Latest reported revenue | INR 11.25 crore |
| Latest reported profit | INR 1.02 crore |
| Latest reported profit margin | Approximately 9.1% |
| Revenue growth multiple | Approximately 61.1 times |
| Missing financial year | FY 2020-21 |
| Unusual financial figures | FY 2023-24 |
| Reported loss years | FY 2016-17 and FY 2019-20 |

These results are derived from the supplied fictional dataset.

The reporting period includes a financial year for which
accounts are unavailable.

The application does not independently verify the supplied
financial information against external corporate records.

## 8. Challenges and Solutions

| Challenge | Resolution |
|---|---|
| Inconsistent financial units | Standardized values to lakhs |
| Inconsistent date formats | Normalized dates |
| Duplicate filing records | Detected and removed identical duplicates |
| Revised financial accounts | Selected applicable revised records |
| Missing financial year | Represented missing information as unavailable |
| Suspicious financial figures | Preserved and flagged reported values |
| Loan chronology inconsistency | Detected and reported the inconsistency |
| Complex financial information | Generated a readable company narrative |
| Large production JavaScript bundle | Implemented component-level code splitting |
| React state management warning | Improved the data-loading lifecycle |
| Browser form-field warnings | Added form-field identifiers |
| Mobile usability | Reviewed and improved responsive layouts |

## 9. Automated Testing Results

Automated tests were implemented using the built-in Node.js
test runner.

Test execution command:

    node --test tests/data.test.js

Final recorded results:

| Test Metric | Result |
|---|---|
| Total tests | 37 |
| Passed | 37 |
| Failed | 0 |
| Skipped | 0 |
| Cancelled | 0 |
| Pass rate | 100% |

The automated tests cover important data processing and
financial analysis scenarios, including:

- Dataset validation.
- Financial unit normalization.
- Date normalization.
- Duplicate filing detection.
- Financial calculations.
- Profit margin calculations.
- Missing financial records.
- Suspicious financial figures.
- Loan chronology inconsistencies.
- Empty and invalid financial inputs.
- Company narrative generation.
- Financial timeline generation.

Passing these tests provides confidence in the implemented
business logic but does not guarantee that every possible
application issue has been identified.

## 10. Static Code Quality Verification

Lint verification command:

    npm run lint

Final recorded results:

| Metric | Result |
|---|---|
| Files checked | 17 |
| Lint rules applied | 104 |
| Warnings | 0 |
| Errors | 0 |

AI assistance was used to investigate and resolve reported
code quality issues while preserving application behavior.

## 11. Production Build Optimization

The initial production build generated a JavaScript bundle
of approximately 708.69 kB.

Vite reported a warning because the bundle exceeded the
500 kB chunk-size warning threshold.

To address this, the following components were separated
using React lazy loading and Suspense:

- FinancialCharts
- CompanyTimeline
- DataQuality
- FilingExplorer

After optimization, the recorded production build included:

| Bundle | Approximate Size |
|---|---|
| Main JavaScript bundle | 247.19 kB |
| Financial charts bundle | 446.28 kB |

The main JavaScript bundle size was reduced by approximately
65% compared with the original main bundle.

This represents a reduction in the main bundle size, not
a 65% reduction in the total application download size.

The subsequent production build completed successfully
without the previously reported large-chunk warning.

Build verification command:

    npm run build

Production preview command:

    npm run preview

## 12. Human Review and Project Ownership

AI was used as a development collaborator rather than as
an unquestioned source of technical or financial information.

My responsibilities during development included:

- Understanding the assignment requirements.
- Breaking the project into implementation stages.
- Providing relevant context and constraints to AI.
- Reviewing and integrating generated code.
- Executing the application locally.
- Inspecting the resulting user interface.
- Reviewing financial outputs.
- Testing application functionality.
- Identifying and reporting errors and warnings.
- Iteratively improving the implementation.
- Preparing the final project documentation.

The final application derives its financial information
from the supplied dataset rather than AI-generated facts.

## 13. Limitations

AI-assisted development has limitations that must be
acknowledged.

- AI-generated code can contain incorrect assumptions.
- Automated tests cannot cover every possible scenario.
- Unusual financial figures require independent verification.
- The application uses a supplied fictional dataset.
- External corporate record verification is not implemented.
- Full browser-based end-to-end automated testing remains
  a potential future improvement.
- Production performance has not been independently
  benchmarked using a comprehensive performance audit.

These limitations are communicated rather than hidden
behind unsupported claims.

## 14. Key Learnings

This project strengthened my understanding of:

- Effective AI prompting.
- Context-aware AI-assisted development.
- Breaking complex requirements into smaller tasks.
- React component architecture.
- JavaScript data processing.
- Financial data normalization.
- Data validation and anomaly detection.
- Business-oriented data storytelling.
- Responsive user interface development.
- Automated testing and debugging.
- Production build optimization.
- Transparent handling of incomplete information.

The most important learning was that AI is most effective
when its output is guided by clear requirements, reviewed
critically and verified through actual execution and testing.

## 15. Conclusion

AI assistance accelerated the development of CompanyStory
and supported an iterative approach to implementation,
debugging, testing and optimization.

The project demonstrates how AI development tools can be
used to transform complex corporate filing records into
an accessible and transparent business intelligence experience.

The focus throughout development was not simply to produce
a functional dashboard, but to ensure that its financial
insights remain understandable, traceable and reproducible.

CompanyStory demonstrates a practical approach to combining
AI-assisted software development with responsible data
handling and human verification.

---

Developed for the FileSure AI Builder Intern
Take-Home Assignment.
