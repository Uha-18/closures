const makeCounter = function (min, max) {
  return {
    increment: function () {
      if (min <= max) {
        return min++;
      }
      return max;
    },
    decrement: function () {
      if (max >= min) {
        return max--;
      }
      return min;
    },
  };
};

const countBetWeen10To20 = makeCounter(5, 8);

console.log(countBetWeen10To20.increment());
console.log(countBetWeen10To20.increment());

console.log(countBetWeen10To20.decrement());
console.log(countBetWeen10To20.decrement());
console.log(countBetWeen10To20.decrement());
