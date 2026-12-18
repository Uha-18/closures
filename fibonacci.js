const fibonacciGenerator = function () {
  let previous = 0;
  let current = 1;

  return function () {
    const next = previous + current;

    previous = current;
    current = next;

    return previous;
  };
};

const fibonacci = fibonacciGenerator();
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
