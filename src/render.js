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
      const Col = document.createElement('tr');
      col = 0;
      item.forEach(() => {
        const cell = document.createElement('td');
        const boat = board.grid[col][row];
        if(boat !== null){
          cell.textContent = 'B';
          cell.classList.add('boat')
          cell.dataset.id = boat.id;
          cell.dataset.length = boat.length;
          cell.dataset.orientation = boat.orientation === 'horizontal' ? "h" : "v"

        }
        // cell.textContent = `[${row},${col}]`
        cell.classList.add('cell');
        cell.id = `cell${board.grid.length * row + col}`;
        Col.append(cell);
        col++;
      })
      row++;
      boardContainer.appendChild(Col);
    });
    boardDisplay.appendChild(boardContainer);
    mainBody.appendChild(boardDisplay);
  }
  function renderBoat(boat, row, col){
    const cell = document.querySelector(`#cell${10 * row + col}`);
    console.log(cell);
    // cell.textContent = 'B';
    // cell.textContent = 'Boat';
    // cell.classList.add('boat')
    // cell.dataset.length = boat.length;
    // cell.dataset.orientation = boat.orientation === 'horizontal' ? "h" : "v"
  }
  function clearBoard(){
    
  }
  function init(game){
    renderBoard(game.player1);
    renderBoard(game.player2);
  }
  return { init }
})()