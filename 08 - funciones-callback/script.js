//son funciones que se ejecutan después de que sucede un evento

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

sum(showResultEnglish, 10, 30, 50);
multiply(showResultSpanish, 30, 30, 23, 3);
