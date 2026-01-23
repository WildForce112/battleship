import { gameBoard } from "./classes/gameBoard";

export const Renderer = (() => {
  const mainBody = document.querySelector('main');
  function renderBoard(player){
    let boardDisplay
    if(player.isComputer == true) boardDisplay = document.querySelector('.computer');
    else boardDisplay = document.querySelector('.human')
    const board = player.gameboard;
    const boardContainer = document.createElement('table');
    boardContainer.classList.add('board-container');
    let row = 0;
    let col = 0;
    board.grid.forEach((item) => {
      const Row = document.createElement('tr');
      col = 0;
      item.forEach(() => {
        const cell = document.createElement('td');
        const boat = board.grid[row][col];
        if(boat !== null){
          cell.classList.add('boat')
          cell.dataset.id = boat.id;
          cell.dataset.length = boat.length;
          cell.dataset.orientation = boat.orientation === 'horizontal' ? "h" : "v"
        }
        cell.classList.add('cell');
        cell.id = `cell${board.grid.length * col + row}`;
        Row.append(cell);
        col++;
      })
      row++;
      boardContainer.appendChild(Row);
    });
    boardDisplay.appendChild(boardContainer);
    mainBody.appendChild(boardDisplay);
  }
  function renderBoat(player){
    const board = player.gameboard;
    const boats = board.ships;
    boats.forEach((boat) => {
      const boatDisplay = document.querySelectorAll(`[data-id="${boat.id}"]`)
      let i = 0;
      boatDisplay.forEach((cell) => {
        if(i === 0) cell.classList.add('start');
        else if(i === cell.dataset.length - 1) cell.classList.add('end');
        if(cell.dataset.orientation === 'h') cell.classList.add('horizontal');
        else if(cell.dataset.orientation === 'v') cell.classList.add('vertical');
        i++;
      })
    })
  }
  function clearBoard(player){
    const display = player.isComputer === true ? document.querySelector('.computer') : document.querySelector('.human')
    display.textContent = '';
    player.gameboard = new gameBoard();
    renderBoard(player);
  }
  function init(game){
    renderBoard(game.player1);
    renderBoat(game.player1);
    renderBoard(game.player2);
  }
  function renderDestroyedBoat(id, type){
    const cell = document.querySelector(`${type} #${id}`)
    cell.classList.add('crossed');
  }
  function renderMissedCell(row, col, type){
    const target = document.querySelector(`${type} #cell${row * 10 + col}`);
    target.classList.add('missed');
  }
  function renderTurn(player){
    const currentDisplay = player.isComputer === false ?
      document.querySelector('.human') : document.querySelector('.computer');
    const opponentDisplay = player.isComputer === true ?
      document.querySelector('.human') : document.querySelector('.computer');
    currentDisplay.style.opacity = 0.5;
    opponentDisplay.style.opacity = 1;
  }
  return { init, clearBoard, renderDestroyedBoat, renderMissedCell, renderTurn }
})()