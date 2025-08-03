//son funciones que se ejecutan después de que sucede un evento

const showResult = (message, result) => {
  console.log(message, result);
};

const showResultEnglish = (result) => {
  console.log("Result is ", result);
};

const showResultSpanish = (result) => {
  console.log("El resultado es ", result);
};
const sum = (retunHandler, ...values) => {
  let total = 0;

  for (const value of values) {
    total = total + value;
  }
  //console.log("result ", total);
  //return total;
  //showResultEnglish(total);
  retunHandler(total);
};

const multiply = (retunHandler, ...values) => {
  let total = 1;

  for (const value of values) {
    total = total * value;
  }

  //console.log("result ", total);
  //return total;
  retunHandler(total);
};

const substract = (retunHandler, ...values) => {
  let total = 0;

  for (const value of values) {
    total -= value;
  }

  retunHandler(total);
};

sum(showResult.bind(this, "Result is"), 10, 30, 50);
multiply(showResult.bind(this, "O resultado e"), 30, 30, 23, 3);
substract(showResult.bind(this, "Il risultato"), 39, 20, 3, -100);
