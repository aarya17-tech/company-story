
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { validateData } from "../src/utils/validateData.js";

const data = JSON.parse(
  fs.readFileSync(
    new URL("../public/data/filings.json", import.meta.url),
    "utf8"
  )
);

test("Original dataset passes structural validation", () => {
  const result = validateData(data);

  assert.equal(result.isValid, true);
  assert.equal(result.validFilings.length, 19);
});

test("Invalid input is rejected", () => {
  assert.equal(validateData(null).isValid, false);
});

test("Missing filings array is rejected", () => {
  assert.equal(
    validateData({ company: "Example Company" }).isValid,
    false
  );
});

test("Empty filings are handled safely", () => {
  const result = validateData({
    company: "Example Company",
    filings: []
  });

  assert.equal(result.isValid, true);
  assert.equal(result.validFilings.length, 0);
  assert.ok(result.warnings.length > 0);
});

test("Negative profit is accepted as a business loss", () => {
  const result = validateData({
    company: "Example Company",
    filings: [
      {
        id: "TEST01",
        form: "Accounts",
        filed: "2025-10-30",
        financial_year: "2024-25",
        unit: "lakhs",
        revenue: 100,
        profit: -20
      }
    ]
  });

  assert.equal(result.validFilings.length, 1);
});

import {
  normalizeData,
  normalizeDate,
  convertToLakhs
} from "../src/utils/normalizeData.js";

test("Indian date format is normalized", () => {
  assert.equal(
    normalizeDate("29/10/2019"),
    "2019-10-29"
  );
});

test("ISO date remains unchanged", () => {
  assert.equal(
    normalizeDate("2025-10-30"),
    "2025-10-30"
  );
});

test("Invalid dates are rejected", () => {
  assert.equal(normalizeDate("31/02/2024"), null);
  assert.equal(normalizeDate("2024-02-30"), null);
  assert.equal(normalizeDate("invalid"), null);
});

test("Rupees are converted to lakhs", () => {
  assert.equal(
    convertToLakhs(1840000, "rupees"),
    18.4
  );
});

test("Crores are converted to lakhs", () => {
  assert.equal(
    convertToLakhs(6.38, "crores"),
    638
  );
});

test("Negative profit remains negative", () => {
  assert.equal(
    convertToLakhs(-310000, "rupees"),
    -3.1
  );
});

test("Duplicate filings are removed", () => {
  const result = normalizeData(data.filings);

  assert.equal(result.normalizedFilings.length, 18);

  assert.equal(
    result.normalizedFilings.filter(
      filing => filing.id === "S1081"
    ).length,
    1
  );

  assert.ok(
    result.issues.some(
      issue => issue.type === "duplicate"
    )
  );
});

test("Filings are sorted chronologically", () => {
  const { normalizedFilings } =
    normalizeData(data.filings);

  for (let i = 1; i < normalizedFilings.length; i++) {
    assert.ok(
      normalizedFilings[i - 1].filed <=
      normalizedFilings[i].filed
    );
  }
});

test("Original data is not modified", () => {
  const original = JSON.stringify(data.filings);

  normalizeData(data.filings);

  assert.equal(
    JSON.stringify(data.filings),
    original
  );
});

test("Empty normalization input is handled", () => {
  const result = normalizeData([]);

  assert.equal(result.normalizedFilings.length, 0);
});

test("Conflicting records are not silently deleted", () => {
  const records = [
    {
      id: "TEST",
      form: "Annual return",
      filed: "2024-01-01",
      shareholders: 2
    },
    {
      id: "TEST",
      form: "Annual return",
      filed: "2024-01-01",
      shareholders: 5
    }
  ];

  const result = normalizeData(records);

  assert.equal(result.normalizedFilings.length, 2);

  assert.ok(
    result.issues.some(
      issue => issue.type === "conflicting-id"
    )
  );
});


import { analyzeFinancials } from "../src/utils/analyzeFinancials.js";
import { normalizeData as normalizeForAnalysis } from "../src/utils/normalizeData.js";
import { readFileSync as readFinancialFile } from "node:fs";

const financialDataset = JSON.parse(
    readFinancialFile(
        new URL("../public/data/filings.json", import.meta.url),
        "utf8"
    )
);

const cleanedFinancials = normalizeForAnalysis(
    financialDataset.filings
).normalizedFilings;

const analysis = analyzeFinancials(cleanedFinancials);

test("Financial timeline contains nine years", () => {
    assert.equal(analysis.financialYears.length, 9);
});

test("Missing financial year is detected", () => {
    assert.ok(analysis.missingYears.includes("2020-21"));
});

test("Missing revenue is not treated as zero", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2020-21"
    );

    assert.equal(year.revenue, null);
    assert.equal(year.profit, null);
});

test("Revised financial accounts are selected", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2021-22"
    );

    assert.equal(year.filingId, "S1171");
    assert.equal(year.revenue, 412.9);
    assert.equal(year.profit, 29.8);
});

test("Latest financial year is correct", () => {
    assert.equal(analysis.latest.year, "2024-25");
    assert.equal(analysis.latest.revenue, 1124.6);
    assert.equal(analysis.latest.profit, 102.3);
});

test("Latest profit margin is calculated correctly", () => {
    assert.equal(analysis.latest.margin, 9.1);
});

test("Suspicious financial figures are detected", () => {
    assert.ok(
        analysis.issues.some(
            issue => issue.type === "financial-anomaly"
        )
    );
});

test("Suspicious values are not silently corrected", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2023-24"
    );

    assert.equal(year.revenue, 8.91);
    assert.equal(year.anomaly, true);
});

test("Loan chronology inconsistency is detected", () => {
    assert.ok(
        analysis.issues.some(
            issue => issue.type === "loan-chronology"
        )
    );
});

test("Growth is unavailable after a missing year", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2021-22"
    );

    assert.equal(year.revenueGrowth, null);
});

test("Business loss years are counted correctly", () => {
    assert.equal(analysis.lossYears, 2);
});

test("Empty financial input is handled safely", () => {
    const empty = analyzeFinancials([]);

    assert.equal(empty.financialYears.length, 0);
    assert.equal(empty.latest, null);
});

test("Invalid financial input is handled safely", () => {
    const invalid = analyzeFinancials(null);

    assert.equal(invalid.financialYears.length, 0);
    assert.equal(invalid.latest, null);
});
test("Financial analysis uses normalized rupee values", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2016-17"
    );

    assert.equal(year.revenue, 18.4);
    assert.equal(year.profit, -3.1);
});

test("Financial analysis uses normalized crore values", () => {
    const year = analysis.financialYears.find(
        item => item.year === "2022-23"
    );

    assert.equal(year.revenue, 638);
    assert.equal(year.profit, 54);
});
// ==========================================
// STORY GENERATION TESTS
// ==========================================

import { generateStory } from "../src/utils/generateStory.js";

const story = generateStory(analysis);

test("Company story generates a valid headline", () => {
    assert.equal(typeof story.headline, "string");
    assert.ok(story.headline.length > 0);
});

test("Company story generates a financial summary", () => {
    assert.equal(typeof story.summary, "string");
    assert.ok(story.summary.includes("2024-25"));
});

test("Story timeline contains all nine financial years", () => {
    assert.equal(story.timeline.length, 9);
});

test("Story explains missing financial accounts", () => {
    const year = story.timeline.find(
        item => item.year === "2020-21"
    );

    assert.ok(year);
    assert.equal(year.missing, true);
    assert.ok(
        /no financial accounts|not available|unavailable/i
            .test(year.description)
    );
});

test("Story describes negative profit as a loss", () => {
    const year = story.timeline.find(
        item => item.year === "2016-17"
    );

    assert.ok(year);
    assert.ok(/loss/i.test(year.description));
});

test("Story warns about suspicious financial figures", () => {
    const year = story.timeline.find(
        item => item.year === "2023-24"
    );

    assert.ok(year);
    assert.equal(year.anomaly, true);
    assert.ok(
        /unusual|caution|verified|verification/i
            .test(year.description)
    );
});