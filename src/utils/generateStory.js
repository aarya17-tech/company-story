// Format financial amounts in Indian currency units
export function formatMoney(value) {
    if (!Number.isFinite(value)) {
        return "Not available";
    }

    const sign = value < 0 ? "-" : "";
    const amount = Math.abs(value);

    if (amount >= 100) {
        return `${sign}₹${(amount / 100).toFixed(2)} crore`;
    }

    return `${sign}₹${amount.toFixed(2)} lakh`;
}


// Generate a readable story for one financial year
export function generateYearStory(year, previousYear) {

    if (year.missing) {
        return `No financial accounts are available for FY ${year.year}. Financial performance cannot be assessed for this period.`;
    }

    const parts = [];

    if (Number.isFinite(year.revenue)) {
        parts.push(
            `The company reported revenue of ${formatMoney(year.revenue)}.`
        );
    } else {
        parts.push("Revenue information is unavailable.");
    }

    if (Number.isFinite(year.profit)) {

        if (year.profit < 0) {
            parts.push(
                `It recorded a loss of ${formatMoney(Math.abs(year.profit))}.`
            );
        } else if (year.profit === 0) {
            parts.push("It reported neither a profit nor a loss.");
        } else {
            parts.push(
                `It earned a profit of ${formatMoney(year.profit)}.`
            );
        }

    } else {
        parts.push("Profit information is unavailable.");
    }

    // Do not describe unreliable growth as genuine growth
    if (year.anomaly || previousYear?.anomaly) {

        parts.push(
            "Revenue comparisons require caution because a reported financial figure appears unusual."
        );

    } else if (
        previousYear &&
        !previousYear.missing &&
        Number.isFinite(year.revenueGrowth)
    ) {

        if (year.revenueGrowth > 0) {
            parts.push(
                `Revenue increased by ${year.revenueGrowth.toFixed(2)}% compared with the previous financial year.`
            );
        } else if (year.revenueGrowth < 0) {
            parts.push(
                `Revenue decreased by ${Math.abs(year.revenueGrowth).toFixed(2)}% compared with the previous financial year.`
            );
        } else {
            parts.push("Revenue remained unchanged.");
        }

    }

    if (year.anomaly) {
        parts.push(
            "The reported figures have been retained without correction and should be verified."
        );
    }

    return parts.join(" ");
}


// Generate the complete company financial story
export function generateStory(analysis = {}) {

    const years = Array.isArray(analysis?.financialYears)
        ? analysis.financialYears
        : [];

    if (years.length === 0) {
        return {
            headline: "No financial story available",
            summary: "There is not enough financial data to generate a company story.",
            highlights: [],
            timeline: []
        };
    }

    const availableYears = years.filter(
        year =>
            !year.missing &&
            (
                Number.isFinite(year.revenue) ||
                Number.isFinite(year.profit)
            )
    );

    const timeline = years.map((year, index) => ({
        year: year.year,
        filingId: year.filingId ?? null,
        description: generateYearStory(
            year,
            years[index - 1]
        ),
        missing: Boolean(year.missing),
        anomaly: Boolean(year.anomaly)
    }));

    if (availableYears.length === 0) {
        return {
            headline: "Financial information unavailable",
            summary: "No usable financial figures were found.",
            highlights: [],
            timeline
        };
    }

    const first = availableYears[0];

    const latest =
        availableYears[availableYears.length - 1];

    const lossYears = availableYears.filter(
        year =>
            Number.isFinite(year.profit) &&
            year.profit < 0
    );

    const missingYears = years.filter(
        year => year.missing
    );

    const anomalyYears = years.filter(
        year => year.anomaly
    );

    const highlights = [];

    let headline = "The company's financial journey";

    if (
        !first.anomaly &&
        !latest.anomaly &&
        Number.isFinite(first.revenue) &&
        Number.isFinite(latest.revenue) &&
        first.revenue > 0 &&
        first !== latest
    ) {

        const growthMultiple =
            latest.revenue / first.revenue;

        if (growthMultiple > 1) {

            headline =
                `Revenue reached ${growthMultiple.toFixed(1)} times its initial reported level`;

            highlights.push(
                `Revenue increased from ${formatMoney(first.revenue)} in FY ${first.year} to ${formatMoney(latest.revenue)} in FY ${latest.year}.`
            );

        } else if (growthMultiple < 1) {

            headline = "Revenue declined over the reported period";

        }

    }

    if (
        Number.isFinite(latest.profit) &&
        latest.profit > 0
    ) {
        highlights.push(
            `The latest available accounts report a profit of ${formatMoney(latest.profit)}.`
        );
    }

    if (lossYears.length > 0) {
        highlights.push(
            `Losses were reported in FY ${lossYears.map(year => year.year).join(", ")}.`
        );
    }

    if (missingYears.length > 0) {
        highlights.push(
            `Financial accounts are missing for FY ${missingYears.map(year => year.year).join(", ")}.`
        );
    }

    if (anomalyYears.length > 0) {
        highlights.push(
            `Unusual financial figures in FY ${anomalyYears.map(year => year.year).join(", ")} require verification.`
        );
    }

    const summary =
        `Available financial records cover FY ${first.year} to FY ${latest.year}. ` +
        `The latest available accounts report revenue of ${formatMoney(latest.revenue)} ` +
        `and ${Number.isFinite(latest.profit) && latest.profit < 0 ? "a loss" : "profit"} of ${formatMoney(Number.isFinite(latest.profit) ? Math.abs(latest.profit) : null)}. ` +
        (
            missingYears.length || anomalyYears.length
                ? "Missing records and unusual figures mean that some year-to-year comparisons should be treated with caution."
                : "The available records provide a year-by-year view of financial performance."
        );

    return {
        headline,
        summary,
        highlights,
        timeline
    };
}