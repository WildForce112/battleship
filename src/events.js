import { Renderer } from "./render";

let computerTargetQueue = [];

function checkNeighbors(cell){
  const index = cell.id.slice(4);
  const char = index.charCodeAt(0) - 65;
  const num = Number(index.slice(1)) - 1;
  const directions = [
    [-1, 0], // up
    [0, 1],  // right
    [1, 0],  // down
    [0, -1]  // left
  ];
  const queue = [];
  directions.forEach(([dNum, dChar]) => {
    const newNum = num + dNum;
    const newChar = char + dChar;
    if (newNum < 0 || newNum > 9 || newChar < 0 || newChar > 9) return;
    const checkNum = newNum + 1;
    const checkChar = String.fromCharCode(newChar + 65);
    const neighbor = document.querySelector(
      `.human #cell${checkChar}${checkNum}`
    )
    if (
      neighbor &&
      !neighbor.classList.contains('checked') &&
      !neighbor.classList.contains('missed') &&
      !neighbor.classList.contains('crossed')
    ) {
      queue.push(neighbor);
    }
  });
  return queue;
}

function checkForSunkedShip(){
  const crossedCells = document.querySelectorAll('.human .crossed');

  crossedCells.forEach((cell) => {
    if (cell.classList.contains('checked')) return;

    const neighbors = checkNeighbors(cell);

    neighbors.forEach((neighbor) => {
      if (
        neighbor &&
        !neighbor.classList.contains('missed') &&
        !neighbor.classList.contains('crossed')
      ) {
        computerTargetQueue.push(neighbor);
      }
    });

    cell.classList.add('checked');
  });
}


const UI = ((game) => {
  const opponentBoard = document.querySelector('.computer')
  let enabled = false;

  function attackFromCell(cell){
    const index = cell.id.slice(4);
    const char = index.slice(0, 1);
    const num = index.slice(1);
    return attackCell(char, num);
  }

  function attackCell(char, num){
    const opponent = game.opponentPlayer;
    const board = opponent.gameboard;
    const wasHit = board.receiveAttack(char, num);
    const type = opponent.isComputer ? ".computer" : ".human";
    if (wasHit) {
      const cell = document.querySelector(`${type} #cell${char}${num}`);
      Renderer.renderDestroyedBoat(cell.id, type);
      checkForSunkedShip();
      if (game.gameOver()) {
        setTimeout(() => {
          alert(`${game.currentPlayer.name} wins`)
        }, 1);
        return "over";
      };
      return "hit";
    }
    Renderer.renderMissedCell(char, num, type);
    return "miss";
  }

  function gameOver(){
    Renderer.clearBoard(game.player1);
    Renderer.clearBoard(game.player2);
    Renderer.init(game);
    addButtons();
  }

  function handleClick(e){
    if(!enabled) return;
    const target = e.target;
    if (!target.classList.contains('cell')) return;
    if (target.classList.contains('missed') || target.classList.contains('crossed')) return;
    const index = e.target.id.slice(4);
    const char = index.slice(0, 1);
    const num = index.slice(1);
    const result = attackCell(char, num);
    if(result === 'miss') endTurn();
    else if(result === 'over'){
      gameOver();
    }
  }

  function ComputerPick(){
    let result;
    if (computerTargetQueue.length > 0) {
      const cell = computerTargetQueue.shift();
      console.log(cell);
      if (
        cell.classList.contains('missed') ||
        cell.classList.contains('crossed')
      ) {
        return ComputerPick(); 
      }
      result = attackFromCell(cell);
    } 
    else {
      let char, num;
      do {
        char = String.fromCharCode(Math.floor(Math.random() * 10 + 65));
        num = Math.floor(Math.random() * 10) + 1;
        result = attackCell(char, num);
      } while (result === "invalid");
    }

    if (result === "miss") {
      endTurn();
    } 
    else if (result === "hit") {
      checkForSunkedShip();
      setTimeout(ComputerPick, 500);
    } 
    else {
      gameOver();
    }
  }

  function startTurn(){
    enabled = true;
  }
  function endTurn(){
    enabled = false;
    game.switchPlayer();
    Renderer.renderTurn(game.currentPlayer);
    if (game.currentPlayer.isComputer) {
      setTimeout(ComputerPick, 0);
    } else {
      startTurn();
    }
  }

  function handleStartButton(e){
    if(game.player1.gameboard.checkEmptyBoard() || 
      game.player2.gameboard.checkEmptyBoard()) {
        alert("Gameboard is empty");
      }
    else{
      removeButtons();
      startTurn();
    }
  }

  function handleRandomButton(e){
    Renderer.clearBoard(game.player1);
    game.player1.gameboard.populateBoard();
    Renderer.clearBoard(game.player2);
    game.player2.gameboard.populateBoard();
    Renderer.init(game);
  }

  function addButtons(){
    Renderer.renderButtons(true);
    const startBtn = document.querySelector('.startBtn')
    const randomBtm = document.querySelector('.randomBtn')
    startBtn.addEventListener('click', handleStartButton);
    randomBtm.addEventListener('click', handleRandomButton);
  }

  function removeButtons(){
    Renderer.renderButtons(false);
    const startBtn = document.querySelector('.startBtn')
    const randomBtm = document.querySelector('.randomBtn')
    startBtn.removeEventListener('click', handleStartButton);
    randomBtm.removeEventListener('click', handleRandomButton);
  }

  function init(){
    Renderer.init(game);
    addButtons();
  }

  opponentBoard.addEventListener('click', handleClick);

  return { init }
})

export { UI }