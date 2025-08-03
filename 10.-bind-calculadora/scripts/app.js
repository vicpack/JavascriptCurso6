"use strict";

let currentResult = 0;

const logEntries = [];

function getUserNumberInput() {
  return +userInput.value; // convierte una cadena a numero
}

function writeToLog(operatorIdentifier, prevValue, operationNumber, result) {
  const logEntry = {
    operation: operatorIdentifier,
    prevValue: prevValue,
    operationNumber: operationNumber,
    result: result,
  };
  logEntries.push(logEntry);
  console.log(logEntries);
}

function createAndWriteOutput(operator, resultBeforeCalc, calcNumber) {
  const calcDescription = resultBeforeCalc + " " + operator + " " + calcNumber;
  currentCalculationOutput.textContent = calcDescription;
  currentResultOutput.textContent = currentResult;
}
function calculationResult(calculationType) {
  const enteredNumber = getUserNumberInput();
  const initialResult = currentResult;

  if (
    (calculationType != "ADD" &&
      calculationType != "SUBSTRACT" &&
      calculationType != "MULTIPLY" &&
      calculationType != "DIVIDE") ||
    enteredNumber === 0
  ) {
    return;
  }

  let mathOperator;

  if (calculationType === "ADD") {
    currentResult = initialResult + enteredNumber;
    mathOperator = "+";
  } else if (calculationType === "SUBSTRACT") {
    currentResult = initialResult - enteredNumber;
    mathOperator = "-";
  } else if (calculationType === "MULTIPLY") {
    currentResult = initialResult * enteredNumber;
    mathOperator = "*";
  } else if (calculationType === "DIVIDE") {
    currentResult = initialResult / enteredNumber;
    mathOperator = "/";
  }
  console.log("enteredNumber", enteredNumber);
  console.log(calculationType);
  console.log("currrentResult", currentResult);

  writeToLog(calculationType, initialResult, enteredNumber, currentResult);
  createAndWriteOutput(mathOperator, initialResult, enteredNumber);
}

addBtn.addEventListener("click", calculationResult.bind(this, "ADD"));
subtractBtn.addEventListener(
  "click",
  calculationResult.bind(this, "SUBSTRACT")
);
multiplyBtn.addEventListener("click", calculationResult.bind(this, "MULTIPLY"));
divideBtn.addEventListener("click", calculationResult.bind(this, "DIVIDE"));
