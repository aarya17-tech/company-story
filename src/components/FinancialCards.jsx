import {
  IndianRupee,
  TrendingUp,
  Percent,
  FileText
} from "lucide-react";

function formatMoney(value) {
  if (!Number.isFinite(value)) {
    return "N/A";
  }

  const sign = value < 0 ? "-" : "";
  const amount = Math.abs(value);

  if (amount >= 100) {
    return `${sign}₹${(amount / 100).toFixed(2)} Cr`;
  }

  return `${sign}₹${amount.toFixed(2)} L`;
}

export default function FinancialCards({
  analysis,
  filingCount = 0
}) {
  const latest = analysis?.latest;

  const cards = [
    {
      label: "Latest Revenue",
      value: formatMoney(latest?.revenue),
      detail: latest?.year
        ? `FY ${latest.year}`
        : "Unavailable",
      icon: IndianRupee
    },
    {
      label: "Latest Profit",
      value: formatMoney(latest?.profit),
      detail: !Number.isFinite(latest?.profit)
        ? "Unavailable"
        : latest.profit < 0
          ? "Reported loss"
          : "Reported earnings",
      icon: TrendingUp
    },
    {
      label: "Profit Margin",
      value: Number.isFinite(latest?.margin)
        ? `${latest.margin.toFixed(1)}%`
        : "N/A",
      detail: "Profit relative to revenue",
      icon: Percent
    },
    {
      label: "Unique Filings",
      value: filingCount,
      detail: "After duplicate removal",
      icon: FileText
    }
  ];

  return (
    <section
      className="financial-cards"
      aria-label="Key financial metrics"
    >
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article
            className="financial-card"
            key={card.label}
          >
            <div className="card-top">
              <span>{card.label}</span>

              <div className="metric-icon">
                <Icon size={20} />
              </div>
            </div>

            <h3>{card.value}</h3>

            <p>{card.detail}</p>
          </article>
        );
      })}
    </section>
  );
}