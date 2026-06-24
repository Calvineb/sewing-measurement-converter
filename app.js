const conversionOptions = document.querySelectorAll(".conversion-option");
const rowsContainer = document.querySelector("#conversion-rows");
const clearAllButton = document.querySelector("#clear-all");
const inputHeading = document.querySelector("#input-heading");
const resultHeading = document.querySelector("#result-heading");

const rowCount = 10;
const storageKey = "sewingMeasurementConverter";
let selectedUnitKey = "inches";

const units = {
  inches: {
    inputHeading: "Inches",
    outputHeading: "Centimeters",
    outputLabel: "cm",
    convertToResult: (value) => value * 2.54
  },
  yards: {
    inputHeading: "Yards",
    outputHeading: "Centimeters",
    outputLabel: "cm",
    convertToResult: (value) => value * 91.44
  },
  centimeters: {
    inputHeading: "Centimeters",
    outputHeading: "Inches",
    outputLabel: "in",
    convertToResult: (value) => value / 2.54
  },
  "centimeters-to-yards": {
    inputHeading: "Centimeters",
    outputHeading: "Yards",
    outputLabel: "yd",
    convertToResult: (value) => value / 91.44
  }
};

function getSelectedUnit() {
  return units[selectedUnitKey] || units.inches;
}

function formatResult(value) {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: 2
  });
}

function calculateResult(inputValue) {
  const numberValue = Number(inputValue);

  if (inputValue.trim() === "" || !Number.isFinite(numberValue)) {
    return "";
  }

  const selectedUnit = getSelectedUnit();
  return `${formatResult(selectedUnit.convertToResult(numberValue))} ${selectedUnit.outputLabel}`;
}

function saveValues() {
  // localStorage keeps the selected unit and typed values after the page closes.
  const inputs = Array.from(document.querySelectorAll(".measure-input"));
  const values = inputs.map((input) => input.value);

  localStorage.setItem(storageKey, JSON.stringify({
    unit: selectedUnitKey,
    values
  }));
}

function updateAllRows() {
  // Auto-calculation happens here whenever the unit changes or a box is typed in.
  const rows = document.querySelectorAll(".conversion-row");
  const selectedUnit = getSelectedUnit();

  inputHeading.textContent = selectedUnit.inputHeading;
  resultHeading.textContent = selectedUnit.outputHeading;
  conversionOptions.forEach((option) => {
    const isSelected = option.dataset.unit === selectedUnitKey;
    option.classList.toggle("is-selected", isSelected);
    option.setAttribute("aria-pressed", String(isSelected));
  });

  rows.forEach((row) => {
    const input = row.querySelector(".measure-input");
    const result = row.querySelector(".result");

    result.textContent = calculateResult(input.value);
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
      unit: units[parsedData.unit] ? parsedData.unit : "inches",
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
selectedUnitKey = savedState.unit;
createRows(savedState.values);
updateAllRows();

conversionOptions.forEach((option) => {
  option.addEventListener("click", () => {
    selectedUnitKey = units[option.dataset.unit] ? option.dataset.unit : "inches";
    updateAllRows();
  });
});

clearAllButton.addEventListener("click", clearAllValues);
