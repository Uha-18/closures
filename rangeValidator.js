const makeRangeValidator = (min, max) => {
  return function (number) {
    return min < number && number < max;
  };
};

const rangeBetweenTenToTwenty = makeRangeValidator(10, 20);
const rangeBetweenFiftyToHundred = makeRangeValidator(50, 100);

console.log(rangeBetweenTenToTwenty(15));
console.log(rangeBetweenFiftyToHundred(70));
