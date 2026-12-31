import {
  Building2,
  CalendarRange,
  FileText,
  CalendarDays,
  TrendingUp,
  Wallet,
  PieChart,
  Info
} from "lucide-react";

function formatMoney(value) {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(value)
  ) {
    return "Unavailable";
  }

  const sign = value < 0 ? "-" : "";
  const amount = Math.abs(value);

  if (amount >= 100) {
    return `${sign}₹${(amount / 100).toFixed(2)} Cr`;
  }

  return `${sign}₹${amount.toFixed(2)} L`;
}

export default function CompanyOverview({
  company,
  analysis,
  filingCount = 0
}) {
  const companyName =
    typeof company === "string" && company.trim()
      ? company.trim()
      : "Company name unavailable";

  const financialYears = Array.isArray(
    analysis?.financialYears
  )
    ? analysis.financialYears
    : [];

  const latest = analysis?.latest;

  const firstYear = financialYears[0]?.year;

  const lastYear =
    financialYears[financialYears.length - 1]?.year;

  const reportingPeriod =
    firstYear && lastYear
      ? `${firstYear} to ${lastYear}`
      : "Unavailable";

  const margin =
    Number.isFinite(latest?.margin)
      ? `${latest.margin.toFixed(2)}%`
      : "Unavailable";

  const details = [
    {
      icon: CalendarRange,
      label: "Reporting period",
      value: reportingPeriod
    },
    {
      icon: FileText,
      label: "Unique filing records",
      value: filingCount
    },
    {
      icon: CalendarDays,
      label: "Financial coverage",
      value: `${financialYears.length} financial years`
    },
    {
      icon: TrendingUp,
      label: "Latest reported revenue",
      value: formatMoney(latest?.revenue)
    },
    {
      icon: Wallet,
      label: "Latest reported profit",
      value: formatMoney(latest?.profit)
    },
    {
      icon: PieChart,
      label: "Latest profit margin",
      value: margin
    }
  ];

  return (
    <section
      className="company-overview"
      aria-labelledby="company-profile-title"
    >
      <div className="company-profile-header">

        <div className="company-profile-identity">

          <div className="company-profile-icon">
            <Building2 size={32} />
          </div>

          <div>
            <span className="company-profile-eyebrow">
              COMPANY PROFILE
            </span>

            <h2 id="company-profile-title">
              {companyName}
            </h2>

            <p>
              Corporate filing intelligence and
              financial overview
            </p>
          </div>

        </div>

        <span className="company-demo-label">
          Fictional dataset
        </span>

      </div>

      <div className="company-profile-grid">

        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div
              className="company-profile-card"
              key={detail.label}
            >
              <div className="company-detail-icon">
                <Icon size={21} />
              </div>

              <span className="company-detail-label">
                {detail.label}
              </span>

              <strong className="company-detail-value">
                {detail.value}
              </strong>
            </div>
          );
        })}

      </div>

      <div className="company-profile-note">
        <Info size={18} />

        <p>
          Company information is derived from the
          supplied fictional filing records.
          Financial coverage includes years with
          missing accounts. Registration details
          not supplied in the company profile
          have not been inferred.
        </p>
      </div>

    </section>
  );
}