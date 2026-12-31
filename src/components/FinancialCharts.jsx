import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine
} from "recharts";

import { TrendingUp, ChartColumn } from "lucide-react";

function formatMoney(value) {
  if (value === null || value === undefined) {
    return "Unavailable";
  }

  const absolute = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  return absolute >= 100
    ? `${sign}₹${(absolute / 100).toFixed(2)} Cr`
    : `${sign}₹${absolute.toFixed(2)} L`;
}

function FinancialTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const record = payload[0].payload;

  return (
    <div className="financial-tooltip">
      <h4>FY {record.year}</h4>

      <p>Revenue: {formatMoney(record.revenue)}</p>

      <p>Profit: {formatMoney(record.profit)}</p>

      <p>
        Profit margin: {record.margin == null
          ? "Unavailable"
          : `${record.margin}%`}
      </p>

      <p className="tooltip-source">
        Source: {record.filingId || "No filing available"}
      </p>

      {record.anomaly && (
        <p className="tooltip-warning">
          Reported figures require verification.
        </p>
      )}
    </div>
  );
}

function RevenueDot(props) {
  const { cx, cy, payload } = props;

  if (cx == null || cy == null) return null;

  return (
    <circle
      cx={cx}
      cy={cy}
      r={payload.anomaly ? 6 : 4}
      fill={payload.anomaly ? "#d97706" : "#147d91"}
      stroke="white"
      strokeWidth={2}
    />
  );
}

export default function FinancialCharts({ analysis }) {
  const years = analysis?.financialYears || [];

  if (!years.some(year =>
    year.revenue != null || year.profit != null
  )) {
    return (
      <section className="chart-panel">
        <h2>Financial performance</h2>
        <p>No financial data is available.</p>
      </section>
    );
  }

  const chartData = years.map((year, index) => {
    const previous = years[index - 1];
    const next = years[index + 1];

    return {
      ...year,

      reliableRevenue:
        year.anomaly ? null : year.revenue,

      uncertainRevenue:
        year.anomaly ||
        previous?.anomaly ||
        next?.anomaly
          ? year.revenue
          : null
    };
  });

  return (
    <section
      className="financial-section"
      id="financials"
    >
      <div className="section-heading">
        <span className="eyebrow">
          FINANCIAL INTELLIGENCE
        </span>

        <h2>Financial performance</h2>

        <p>
          Explore how the company's revenue and
          profitability have changed over time.
        </p>
      </div>

      <div className="charts-grid">

        {/* Revenue chart */}

        <article className="chart-panel">
          <div className="chart-heading">
            <TrendingUp size={22} />

            <div>
              <h3>Revenue journey</h3>
              <p>Annual reported revenue</p>
            </div>
          </div>

          <div className="chart-wrapper">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <LineChart
                data={chartData}
                margin={{
                  top: 15,
                  right: 15,
                  left: 5,
                  bottom: 15
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tickFormatter={formatMoney}
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={85}
                />

                <Tooltip
                  content={<FinancialTooltip />}
                />

                <Line
                  type="linear"
                  dataKey="reliableRevenue"
                  stroke="#147d91"
                  strokeWidth={3}
                  connectNulls={false}
                  dot={<RevenueDot />}
                  activeDot={{ r: 7 }}
                />

                <Line
                  type="linear"
                  dataKey="uncertainRevenue"
                  stroke="#d97706"
                  strokeWidth={2}
                  strokeDasharray="6 5"
                  connectNulls={false}
                  dot={<RevenueDot />}
                />

              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot teal" />
              Reported revenue
            </span>

            <span>
              <i className="legend-dot amber" />
              Uncertain comparison
            </span>
          </div>
        </article>

        {/* Profit chart */}

        <article className="chart-panel">
          <div className="chart-heading">
            <ChartColumn size={22} />

            <div>
              <h3>Profit and loss journey</h3>
              <p>Annual reported profitability</p>
            </div>
          </div>

          <div className="chart-wrapper">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={chartData}
                margin={{
                  top: 15,
                  right: 15,
                  left: 5,
                  bottom: 15
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tickFormatter={formatMoney}
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={85}
                />

                <Tooltip
                  content={<FinancialTooltip />}
                  cursor={{ fill: "#f1f5f9" }}
                />

                <ReferenceLine
                  y={0}
                  stroke="#94a3b8"
                />

                <Bar
                  dataKey="profit"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={35}
                >
                  {chartData.map((year) => (
                    <Cell
                      key={year.year}
                      fill={
                        year.anomaly
                          ? "#d97706"
                          : year.profit < 0
                            ? "#dc6262"
                            : "#147d91"
                      }
                    />
                  ))}
                </Bar>

              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot teal" />
              Profit
            </span>

            <span>
              <i className="legend-dot red" />
              Loss
            </span>

            <span>
              <i className="legend-dot amber" />
              Unusual figure
            </span>
          </div>
        </article>

      </div>

      <div className="chart-data-note">
        Missing financial records are shown as gaps,
        not zero. Amber markings indicate reported
        figures or comparisons that require
        verification. Original values have been retained.
      </div>
    </section>
  );
}