
export function validateData(data) {
  const errors = [];
  const warnings = [];
  const validFilings = [];

  // Validate the root JSON structure
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {
      isValid: false,
      errors: ["Invalid JSON structure. Expected an object."],
      warnings,
      validFilings
    };
  }

  // Validate company name
  if (
    typeof data.company !== "string" ||
    !data.company.trim()
  ) {
    errors.push("Company name is missing or invalid.");
  }

  // Validate filings array
  if (!Array.isArray(data.filings)) {
    errors.push("Filings must be an array.");

    return {
      isValid: false,
      errors,
      warnings,
      validFilings
    };
  }

  // Handle empty dataset
  if (data.filings.length === 0) {
    warnings.push("No filings are available.");
  }

  // Validate individual filings
  data.filings.forEach((filing, index) => {
    if (
      !filing ||
      typeof filing !== "object" ||
      Array.isArray(filing)
    ) {
      warnings.push(`Record ${index + 1} is invalid.`);
      return;
    }

    const requiredFields = ["id", "form", "filed"];

    const missingFields = requiredFields.filter(
      field =>
        typeof filing[field] !== "string" ||
        !filing[field].trim()
    );

    if (missingFields.length > 0) {
      warnings.push(
        `Record ${index + 1}: Missing or invalid fields - ${missingFields.join(", ")}`
      );
      return;
    }

    // Check financial records
    if (filing.form === "Accounts") {
      if (
        !Number.isFinite(filing.revenue) ||
        !Number.isFinite(filing.profit)
      ) {
        warnings.push(
          `${filing.id}: Invalid financial values.`
        );
        return;
      }

      const units = ["rupees", "lakhs", "crores"];

      if (!units.includes(filing.unit)) {
        warnings.push(
          `${filing.id}: Unsupported currency unit.`
        );
        return;
      }

      if (
        typeof filing.financial_year !== "string" ||
        !/^\d{4}-\d{2}$/.test(filing.financial_year)
      ) {
        warnings.push(
          `${filing.id}: Invalid financial year.`
        );
        return;
      }
    }

    validFilings.push({ ...filing });
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    validFilings
  };
}
