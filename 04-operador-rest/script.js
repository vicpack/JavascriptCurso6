function sum(a, b, c, d) {
  return a + b + c + d;
}

console.log(sum(10, 20, 30, 50));

//con operador rest
function suma(...values) {
  // values = [a,b,c,d]
  let total = 0;
  for (const value of values) {
    total = total + value;
  }
  return total;
}

console.log(suma(10, 20, 10, 20));
