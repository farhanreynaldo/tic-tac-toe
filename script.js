function createPlayer(sign) {
  return { sign };
}

const gameBoard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];
  const show = () => console.log(board);

  const getSignIndices = (sign) => {
    let indices = [];
    board.forEach((item, index) => {
      if (item == sign) {
        indices.push(index);
      }
    });
    return indices;
  };

  const setSign = (player, pos) => {
    board.splice(pos, 1, player.sign);
  };

  const isWin = (player) => {
    const winPositions = [
      // Horizontal
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      // Vertical
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      // Diagonal
      [0, 4, 8],
      [2, 4, 6],
    ];

    const indices = getSignIndices(player.sign);
    let found = false;
    winPositions.forEach((winpos) => {
      if (winpos.every((r) => indices.includes(r))) {
        found = true;
      }
    });
    return found;
  };
  return { show, getSignIndices, setSign, isWin };
})();

const p1 = createPlayer("X");
const p2 = createPlayer("O");
gameBoard.setSign(p1, 0);
gameBoard.setSign(p1, 4);
gameBoard.setSign(p1, 7);
// gameBoard.show();
// gameBoard.getSignIndices(p1.sign);
gameBoard.isWin(p1);
