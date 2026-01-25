import { Renderer } from "./render";

const UI = ((game) => {
  const opponentBoard = document.querySelector('.computer')
  let enabled = false;

  function attackCell(char, num){
    const opponent = game.opponentPlayer;
    const board = opponent.gameboard;
    const tempNum = num - 1;
    const tempChar = char.charCodeAt() - 65;
    if (
      board.missed.some(([r, c]) => r === tempNum && c === tempChar - 65) || board.grid[tempNum][tempChar]?.hits > 0
    ) {
      return "invalid";
    }
    const wasHit = board.receiveAttack(char, num);
    const type = opponent.isComputer ? ".computer" : ".human";
    if (wasHit) {
      const cell = document.querySelector(`${type} #cell${char}${num}`);
      console.log(cell);
      Renderer.renderDestroyedBoat(cell.id, type);
      return "hit";
    }
    Renderer.renderMissedCell(char, num, type);
    return "miss";
  }

  function handleClick(e){
    if(!enabled) return;
    const target = e.target;
    if (!target.classList.contains('cell')) return;
    if (target.classList.contains('missed') || target.classList.contains('crossed')) return;
    const index = e.target.id.slice(4);
    const char = index.slice(0, 1);
    const num = index.slice(1);
    console.log("Human", char, num);

    const result = attackCell(char, num);
    if(result === 'miss') endTurn();
  }

  function ComputerPick(){
    let char, num, result;
    do {
      char = String.fromCharCode(Math.floor(Math.random() * 10 + 65));
      num = Math.floor(Math.random() * 10) + 1;
      console.log("computer", char, num);
      result = attackCell(char, num);
    } while (result === "invalid");
    if (result === "miss") {
      endTurn();
    } else {
      // ComputerPick();
      setTimeout(ComputerPick, 1000);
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