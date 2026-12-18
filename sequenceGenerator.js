const sequenceGenerator = function (initState, fn) {
  let state = initState;

  return function () {
    const oldState = state;
    state = fn(state);

    return oldState;
  };
};

const consecutiveNumbers = sequenceGenerator(1, (x) => x + 1);
const evenNumbers = sequenceGenerator(0, (x) => x + 2);
const powersOf3 = sequenceGenerator(1, (x) => x * 3);
const squareConsecutiveNumbers = sequenceGenerator(1, (x) => x + 1);

console.log(consecutiveNumbers() ** 2);
console.log(consecutiveNumbers() ** 2);
console.log(consecutiveNumbers() ** 2);
console.log(consecutiveNumbers() ** 2);
