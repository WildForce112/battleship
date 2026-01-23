import { Renderer } from "./render";

const UI = ((game) => {
  const opponentBoard = document.querySelector('.computer')
  let enabled = false;

  function attackCell(row, col){
    const opponent = game.opponentPlayer;
    const board = opponent.gameboard;
    if (
      board.missed.some(([r, c]) => r === row && c === col) || board.grid[row][col]?.hits > 0
    ) {
      return "invalid";
    }
    const wasHit = board.receiveAttack(row, col);
    const type = opponent.isComputer ? ".computer" : ".human";
    if (wasHit) {
      const cell = document.querySelector(`${type} #cell${row * 10 + col}`);
      console.log(cell);
      Renderer.renderDestroyedBoat(cell.id, type);
      return "hit";
    }
    Renderer.renderMissedCell(row, col, type);
    return "miss";
  }

  function handleClick(e){
    if(!enabled) return;
    const target = e.target;
    if (!target.classList.contains('cell')) return;
    const index = e.target.id.slice(4);
    const row = Math.floor(index / 10);
    const col = index % 10;
    console.log("Human", row, col);

    const result = attackCell(row, col);
    if(result === 'miss') endTurn();
  }

  function ComputerPick(){
    let row, col, result;
    do {
      row = Math.floor(Math.random() * 10);
      col = Math.floor(Math.random() * 10);
      console.log("computer", row, col);
      result = attackCell(row, col);
    } while (result === "invalid");
    if (result === "miss") {
      endTurn();
    } else {
      ComputerPick();
      // setTimeout(ComputerPick, 600);
    }
  }

  function startTurn(){
    enabled = true;
    Renderer.renderTurn(game.currentPlayer);
  }
  function endTurn(){
    enabled = false;
    if (game.gameOver()) return;
    game.switchPlayer();
    if (game.currentPlayer.isComputer) {
      ComputerPick();
    } else {
      startTurn();
    }
  }

  opponentBoard.addEventListener('click', handleClick);

  return { startTurn }
})

export { UI }