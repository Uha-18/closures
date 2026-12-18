const makeCountDown = function (maximum) {
  return function () {
    if (maximum >= 0) {
      return maximum--;
    }
    return 0;
  };
};

const countDown = makeCountDown(3);

console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
