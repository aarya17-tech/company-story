
function round(value) {
    return Math.round(value * 100) / 100;
}

function getFinancialYear(startYear) {
    return `${startYear}-${String(startYear + 1).slice(-2)}`;
}

export function analyzeFinancials(filings = []) {
    const issues = [];
    const accountsByYear = new Map();

    const result = {
        financialYears: [],
        issues,
        latest: null,
        profitableYears: 0,
        lossYears: 0,
        missingYears: []
    };

    if (!Array.isArray(filings)) {
        return result;
    }

    // 1. Group financial accounts by financial year
    const accounts = filings.filter(
        filing => filing?.form === "Accounts"
    );

    for (const filing of accounts) {
        const year = filing.financial_year;

        if (
            typeof year !== "string" ||
            !/^\d{4}-\d{2}$/.test(year) ||
            getFinancialYear(Number(year.slice(0, 4))) !== year
        ) {
            issues.push({
                type: "invalid-financial-year",
                severity: "warning",
                filingId: filing.id,
                message: "Invalid financial year.",
                action: "Excluded from financial calculations."
            });
            continue;
        }

        if (!accountsByYear.has(year)) {
            accountsByYear.set(year, []);
        }

        accountsByYear.get(year).push(filing);
    }

    // 2. Select revised accounts where available
    const selectedAccounts = new Map();

    for (const [year, records] of accountsByYear) {
        const revised = records.filter(
            record => String(record.note || "")
                .trim()
                .toLowerCase() === "revised"
        );

        const candidates = revised.length ? revised : records;

        const sorted = [...candidates].sort(
            (a, b) => String(b.filed)
                .localeCompare(String(a.filed))
        );

        const selected = sorted[0];

        selectedAccounts.set(year, selected);

        if (records.length > 1) {
            issues.push({
                type: revised.length
                    ? "revised-accounts"
                    : "multiple-accounts",
                severity: revised.length ? "info" : "warning",
                filingId: selected.id,
                message: `Multiple accounts found for FY ${year}.`,
                action: revised.length
                    ? `Selected revised filing ${selected.id}.`
                    : `Selected latest filing ${selected.id}; verification recommended.`
            });
        }
    }

    // 3. Find the financial year range
    const years = [...selectedAccounts.keys()]
        .map(year => Number(year.slice(0, 4)))
        .sort((a, b) => a - b);

    if (years.length > 0) {
        const firstYear = years[0];
        const lastYear = years[years.length - 1];

        // 4. Build a continuous financial timeline
        for (let year = firstYear; year <= lastYear; year++) {
            const financialYear = getFinancialYear(year);
            const account = selectedAccounts.get(financialYear);

            if (!account) {
                result.missingYears.push(financialYear);

                result.financialYears.push({
                    year: financialYear,
                    revenue: null,
                    profit: null,
                    margin: null,
                    revenueGrowth: null,
                    missing: true
                });

                issues.push({
                    type: "missing-year",
                    severity: "warning",
                    filingId: null,
                    message: `No accounts found for FY ${financialYear}.`,
                    action: "Displayed as unavailable, not zero."
                });

                continue;
            }

            const revenue = Number.isFinite(account.revenueLakhs)
                ? account.revenueLakhs
                : null;

            const profit = Number.isFinite(account.profitLakhs)
                ? account.profitLakhs
                : null;

            const margin =
                revenue !== null &&
                revenue > 0 &&
                profit !== null
                    ? round((profit / revenue) * 100)
                    : null;

            if (revenue === null || profit === null) {
                issues.push({
                    type: "missing-financial-value",
                    severity: "warning",
                    filingId: account.id,
                    message: `Incomplete financial values for FY ${financialYear}.`,
                    action: "Unavailable values are not treated as zero."
                });
            }

            result.financialYears.push({
                year: financialYear,
                filingId: account.id,
                revenue,
                profit,
                margin,
                revenueGrowth: null,
                missing: false,
                anomaly: false
            });

            if (profit !== null && profit > 0) {
                result.profitableYears++;
            }

            if (profit !== null && profit < 0) {
                result.lossYears++;
            }
        }
    }

    // 5. Calculate year-on-year revenue growth
    for (let i = 1; i < result.financialYears.length; i++) {
        const current = result.financialYears[i];
        const previous = result.financialYears[i - 1];

        if (
            current.revenue !== null &&
            previous.revenue !== null &&
            previous.revenue > 0
        ) {
            current.revenueGrowth = round(
                ((current.revenue - previous.revenue) /
                    previous.revenue) * 100
            );
        }
    }

    // 6. Detect suspicious financial values
    for (let i = 1; i < result.financialYears.length - 1; i++) {
        const previous = result.financialYears[i - 1];
        const current = result.financialYears[i];
        const next = result.financialYears[i + 1];

        if (
            previous.revenue > 0 &&
            current.revenue > 0 &&
            next.revenue > 0 &&
            current.revenue < previous.revenue * 0.1 &&
            next.revenue > current.revenue * 10
        ) {
            current.anomaly = true;

            issues.push({
                type: "financial-anomaly",
                severity: "warning",
                filingId: current.filingId,
                message:
                    `Unusually low revenue in FY ${current.year}. ` +
                    "Possible reporting or unit inconsistency.",
                action:
                    "Original reported values retained. " +
                    "Verification recommended."
            });
        }
    }

    // 7. Detect loan chronology inconsistencies
    const registrations = filings.filter(
        filing => filing?.form === "Loan registered"
    );

    const repayments = filings.filter(
        filing => filing?.form === "Loan repaid"
    );

    for (const repayment of repayments) {
        if (
            !repayment.lender ||
            !Number.isFinite(repayment.amount_inr) ||
            !repayment.filed
        ) {
            continue;
        }

        const matchingLoans = registrations.filter(
            loan =>
                loan.lender === repayment.lender &&
                loan.amount_inr === repayment.amount_inr &&
                loan.filed
        );

        if (
            matchingLoans.length > 0 &&
            matchingLoans.every(
                loan => repayment.filed < loan.filed
            )
        ) {
            issues.push({
                type: "loan-chronology",
                severity: "warning",
                filingId: repayment.id,
                message:
                    "Loan repayment predates matching loan registration.",
                action:
                    "Both records retained. Dates and loan identity require verification."
            });
        }
    }

    // 8. Identify the latest available financial year
    result.latest = [...result.financialYears]
        .reverse()
        .find(year => !year.missing) || null;

    return result;
}
