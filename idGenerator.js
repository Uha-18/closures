const makeIdGenerator = function () {
  let id = 1;
  return function () {
    return id++;
  };
};

const first = makeIdGenerator();
const second = makeIdGenerator();

console.log(first());
console.log(first());
console.log(first());
console.log(second());
console.log(second());
console.log(second());
