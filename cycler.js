const trafficCycler = function (elements) {
  let index = 0;
  return function () {
    let element = elements[index];
    index = (index + 1) % elements.length;
    return element;
  };
};

const signals = trafficCycler(["red", "yellow", "green"]);

console.log(signals());
console.log(signals());
console.log(signals());
console.log(signals());
console.log(signals());
console.log(signals());
