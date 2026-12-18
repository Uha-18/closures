// const incrementer = function () {
//   let x = 1;

//   return function () {
//     return x++;
//   };
// };
// const countSteps = incrementer();

// const cycler = function (elements) {
//   let index = 0;

//   return function () {
//     const element = elements[index];
//     console.log(index);

//     index = (index + 1) % elements.length;

//     return element;
//   };
// };

// const nextDirection = cycler(["up", "right", "down", "left"]);

// console.log(nextDirection());
// console.log(nextDirection());
// console.log(nextDirection());
// console.log(nextDirection());
// console.log(nextDirection());
// console.log(nextDirection());

const makePlayer = function () {
  let x = 0;
  let y = 0;

  return {
    moveUp: function () {
      return y--;
    },

    moveDown: function () {
      return y++;
    },

    moveLeft: function () {
      return x--;
    },

    moveRight: function () {
      return x++;
    },

    getPosition: function () {
      return {
        x: x,
        y: y,
      };
    },
  };
};

const player = makePlayer();

// console.log(player.moveRight());
// console.log(player.moveRight());
// console.log(player.moveDown());
// console.log(player.getPosition());
// console.log(player.x);
// player.x = 100;
// console.log(player.x);
// console.log(Object.keys(player));
// const anotherPlayer = makePlayer();

// console.log(anotherPlayer.moveUp());
// console.log(anotherPlayer.moveUp());
// console.log(anotherPlayer.getPosition()); // { x: 0, y: -2 }
const inc = function (x) {
  return x + 1;
};
const compose = function (f, g) {
  return function (x) {
    return f(g(x));
  };
};
const incBy3 = [inc, inc, inc].reduce(compose, (x) => x);

console.log(incBy3(4));

const partial = function (fn, ...partialElements) {
  return function (...restElements) {
    return fn(...partialElements, ...restElements);
  };
};
