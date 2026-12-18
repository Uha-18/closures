const createPlayer = function () {
  let x = 0;
  let y = 0;
  return {
    moveUp: function () {
      y++;
    },
    moveDown: function () {
      y--;
    },
    moveRight: function () {
      x++;
    },
    moveLeft: function () {
      x--;
    },
    reset: function () {
      x = 0;
      y = 0;
    },
    getPosition: function () {
      return { x, y };
    },
  };
};

const player = createPlayer();
console.log(player.moveUp());
console.log(player.moveUp());
console.log(player.moveRight());
console.log(player.moveRight());
console.log(player.moveRight());
console.log(player.getPosition());
console.log(player.reset());
console.log(player.getPosition());
