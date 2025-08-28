function createPlayer(sign) {
  const getSign = () => sign;
  return { getSign };
}

const displayController = (function () {
  const boxLi = document.querySelectorAll(".box");
  const infoPar = document.querySelector(".info");
  const resetButton = document.querySelector(".reset");

  resetButton.addEventListener("click", (e) => {
    gameBoard.reset();
    gameController.reset();
    updateGameBoard();
    setMessage("X goes first");
  });

  boxLi.forEach((box) => {
    box.addEventListener("click", (e) => {
      if (gameController.getIsOver() || box.textContent !== "") return;
      gameController.playRound(parseInt(box.dataset.number));
      updateGameBoard();
    });
  });

  const setResult = (sign) => {
    if (sign === "Draw") {
      infoPar.textContent = "It's a draw";
    } else {
      infoPar.textContent = `Player ${sign} wins!`;
    }
  };

  const setMessage = (text) => {
    infoPar.textContent = text;
  };

  const updateGameBoard = () => {
    for (let i = 0; i < boxLi.length; i++) {
      boxLi[i].textContent = gameBoard.getSignValue(i);
    }
  };

  return { setResult, updateGameBoard, setMessage };
})();

const gameBoard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];

  const getSignIndices = (sign) => {
    return board
      .map((value, index) => (value === sign ? index : -1))
      .filter((value) => value !== -1);
  };

  const getSignValue = (index) => {
    return board[index];
  };

  const setSign = (player, pos) => {
    board.splice(pos, 1, player.getSign());
  };

  const reset = () => {
    for (let i = 0; i < board.length; i++) {
      board[i] = "";
    }
  };

  return { setSign, reset, getSignValue, getSignIndices };
})();

const gameController = (function () {
  const p1 = createPlayer("X");
  const p2 = createPlayer("O");
  let round = 1;
  let isOver = false;

  const checkWin = (player) => {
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

    const indices = gameBoard.getSignIndices(player.getSign());
    let isWin = false;
    winPositions.forEach((winpos) => {
      if (winpos.every((r) => indices.includes(r))) {
        isWin = true;
      }
    });
    return isWin;
  };

  const playRound = (pos) => {
    let p = getCurrentPlayer();
    gameBoard.setSign(p, pos);
    if (checkWin(p)) {
      displayController.setResult(p.getSign());
      isOver = true;
      return;
    }
    if (round === 9) {
      displayController.setResult("Draw");
      isOver = true;
      return;
    }
    round++;
    displayController.setMessage(`Player ${getCurrentPlayer().getSign()} turn`);
  };

  const getCurrentPlayer = () => {
    return round % 2 ? p1 : p2;
  };

  const reset = () => {
    round = 1;
    isOver = false;
  };

  const getIsOver = () => {
    return isOver;
  };
  return { checkWin, playRound, reset, getIsOver };
})();

// gameController.playRound(0); // X
// gameController.playRound(1); // O
// gameController.playRound(4); // X
// gameController.playRound(2); // O
// gameController.playRound(7); // X
// gameController.playRound(3); // O
// gameController.playRound(5); // X
// gameController.playRound(8); // O
// gameController.playRound(6); // X
// gameBoard.show();
