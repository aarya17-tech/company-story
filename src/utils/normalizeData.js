
const UNIT_MULTIPLIERS = {
  rupees: 0.00001,
  lakhs: 1,
  crores: 100
};

// Convert supported dates to YYYY-MM-DD
export function normalizeDate(value) {
  if (typeof value !== "string") {
    return null;
  }

  const date = value.trim();
  let normalized;

  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    normalized = date;
  } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(date)) {
    const [day, month, year] = date.split("/");
    normalized = `${year}-${month}-${day}`;
  } else {
    return null;
  }

  const parsed = new Date(
    `${normalized}T00:00:00Z`
  );

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== normalized
  ) {
    return null;
  }

  return normalized;
}

// Convert financial amounts to lakhs
export function convertToLakhs(value, unit) {
  if (
    !Number.isFinite(value) ||
    !Object.hasOwn(UNIT_MULTIPLIERS, unit)
  ) {
    return null;
  }

  return Number(
    (value * UNIT_MULTIPLIERS[unit]).toFixed(6)
  );
}

// Compare records independently of property order
function canonicalize(value) {
  if (Array.isArray(value)) {
    return value.map(canonicalize);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map(key => [key, canonicalize(value[key])])
    );
  }

  return value;
}

// Normalize all valid filings
export function normalizeData(filings) {
  const normalizedFilings = [];
  const issues = [];
  const seen = new Map();

  if (!Array.isArray(filings)) {
    return {
      normalizedFilings,
      issues: [
        {
          type: "invalid-input",
          severity: "error",
          message: "Expected an array of filings."
        }
      ]
    };
  }

  filings.forEach(filing => {
    if (!filing || typeof filing !== "object") {
      return;
    }

    const normalizedDate = normalizeDate(filing.filed);

    // Reject invalid dates
    if (!normalizedDate) {
      issues.push({
        type: "invalid-date",
        severity: "error",
        filingId: filing.id,
        message: `Invalid filing date: ${filing.filed}`,
        action: "Record excluded from the timeline."
      });

      return;
    }

    // Report date format changes
    if (normalizedDate !== filing.filed) {
      issues.push({
        type: "date-format",
        severity: "info",
        filingId: filing.id,
        message: `Date ${filing.filed} standardized.`,
        action: `Converted to ${normalizedDate}.`
      });
    }

    const normalized = {
      ...filing,
      filed: normalizedDate
    };

    // Standardize financial amounts
    if (filing.form === "Accounts") {
      normalized.revenueLakhs = convertToLakhs(
        filing.revenue,
        filing.unit
      );

      normalized.profitLakhs = convertToLakhs(
        filing.profit,
        filing.unit
      );
    }

    const signature = JSON.stringify(
      canonicalize(normalized)
    );

    // Detect duplicate and conflicting IDs
    if (seen.has(filing.id)) {
      const previous = seen.get(filing.id);

      if (previous.has(signature)) {
        issues.push({
          type: "duplicate",
          severity: "warning",
          filingId: filing.id,
          message: `Duplicate filing ${filing.id} found.`,
          action: "Identical record counted only once."
        });

        return;
      }

      issues.push({
        type: "conflicting-id",
        severity: "warning",
        filingId: filing.id,
        message: `Different records share ID ${filing.id}.`,
        action: "Both records retained for verification."
      });

      previous.add(signature);
    } else {
      seen.set(filing.id, new Set([signature]));
    }

    if (
      filing.form === "Accounts" &&
      filing.unit !== "lakhs"
    ) {
      issues.push({
        type: "unit-conversion",
        severity: "info",
        filingId: filing.id,
        message: `Financial values reported in ${filing.unit}.`,
        action: "Converted to lakhs for comparison."
      });
    }

    normalizedFilings.push(normalized);
  });

  // Arrange filings chronologically
  normalizedFilings.sort((a, b) =>
    a.filed.localeCompare(b.filed)
  );

  return {
    normalizedFilings,
    issues
  };
}
