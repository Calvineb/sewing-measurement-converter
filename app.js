const unitSelect = document.querySelector("#unit-select");
const rowsContainer = document.querySelector("#conversion-rows");
const clearAllButton = document.querySelector("#clear-all");

const rowCount = 10;
const storageKey = "sewingMeasurementConverter";

// These conversion rates turn the selected unit into centimeters.
const centimetersPerUnit = {
  inches: 2.54,
  yards: 91.44
};

function getUnitLabel() {
  return unitSelect.value === "yards" ? "yards" : "inches";
}

function formatCentimeters(value) {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: 2
  });
}

function calculateCentimeters(inputValue) {
  const numberValue = Number(inputValue);

  if (inputValue.trim() === "" || !Number.isFinite(numberValue)) {
    return "";
  }

  return `${formatCentimeters(numberValue * centimetersPerUnit[unitSelect.value])} cm`;
}

function saveValues() {
  // localStorage keeps the selected unit and typed values after the page closes.
  const inputs = Array.from(document.querySelectorAll(".measure-input"));
  const values = inputs.map((input) => input.value);

  localStorage.setItem(storageKey, JSON.stringify({
    unit: unitSelect.value,
    values
  }));
}

function updateAllRows() {
  // Auto-calculation happens here whenever the unit changes or a box is typed in.
  const rows = document.querySelectorAll(".conversion-row");
  const unitLabel = getUnitLabel();

  rows.forEach((row) => {
    const input = row.querySelector(".measure-input");
    const label = row.querySelector(".unit-label");
    const result = row.querySelector(".result");

    label.textContent = unitLabel;
    result.textContent = calculateCentimeters(input.value);
  });

  saveValues();
}

function loadSavedValues() {
  const savedData = localStorage.getItem(storageKey);

  if (!savedData) {
    return { unit: "inches", values: [] };
  }

  try {
    const parsedData = JSON.parse(savedData);
    return {
      unit: parsedData.unit === "yards" ? "yards" : "inches",
      values: Array.isArray(parsedData.values) ? parsedData.values : []
    };
  } catch (error) {
    return { unit: "inches", values: [] };
  }
}

function createRows(savedValues) {
  for (let index = 0; index < rowCount; index += 1) {
    const row = document.createElement("div");
    row.className = "conversion-row";

    row.innerHTML = `
      <input
        class="measure-input"
        type="number"
        inputmode="decimal"
        step="any"
        aria-label="Measurement ${index + 1}"
      >
      <span class="unit-label"></span>
      <output class="result" aria-live="polite"></output>
    `;

    const input = row.querySelector(".measure-input");
    input.value = savedValues[index] || "";

    // Each input updates immediately while the user types, with no Enter key needed.
    input.addEventListener("input", updateAllRows);

    rowsContainer.appendChild(row);
  }
}

function clearAllValues() {
  // Clear All empties every box, then saves the cleared scratchpad.
  const inputs = document.querySelectorAll(".measure-input");

  inputs.forEach((input) => {
    input.value = "";
  });

  updateAllRows();
}

const savedState = loadSavedValues();
unitSelect.value = savedState.unit;
createRows(savedState.values);
updateAllRows();

unitSelect.addEventListener("change", updateAllRows);
clearAllButton.addEventListener("click", clearAllValues);
