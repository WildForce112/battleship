import { Ship } from "./ship";

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export class gameBoard{
  constructor(){
    this.grid = Array.from({ length: 10}, () => Array(10).fill(null));
    this.ships = [];
    this.missed = [];
  }
  addShip(ship, row, column, orientation){
    if(this.isOutOfBound(ship, row, column, orientation)){
      console.log("Ship is out of bounds");
      return false;
    }
    if(this.isOverLapped(ship, row, column, orientation)){
      console.log("Ship is overlapsed with another ship");
      return false;
    }
    ship.orientation = orientation;
    this.ships.push(ship);
    if(orientation === 'horizontal'){
      for(let i = 0; i < ship.length; i++){
        this.grid[row][column + i] = ship;
      }
    }
    else{
      for(let i = 0; i < ship.length; i++){
        this.grid[row - i][column] = ship;
      }
    }
    return true;
  }
  isOutOfBound(ship, row, column, orientation){
    if(orientation === 'horizontal'){
      return column + (ship.length - 1) > 9
    }
    else return row - (ship.length - 1) < 0
  }
  isOverLapped(ship, row, column, orientation){
    if(orientation === 'horizontal'){
      for(let i = 0; i < ship.length; i++){
        if(this.grid[row][column + i] !== null) return true;
      }
    }
    else{
      for(let i = 0; i < ship.length; i++){
        if(this.grid[row - i][column] !== null) return true;
      }
    }
    return false;
  }
  receiveAttack(row, column){
    const gotHit = this.grid[row][column];
    if(gotHit === null){
      this.missed.push([row, column]);
      return false;
    }
    gotHit.hit();
    console.log("Hit ship at", row, column);
    return true;
  }
  populateBoard(){
    const shipLengths = [2,2,2,2,3,3,3,4,4,5];
    shipLengths.forEach((l) => {
      let placed = false;
      while(!placed){
        const row = randomInt(0, 9);
        const column = randomInt(0, 9);
        const orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
        const ship = new Ship(l);
        try{
          this.addShip(ship, row, column, orientation);
          placed = true;
        }
        catch(err){
          // placement failed => retry
        }
      }
    })
  }
  allShipsSunk() {
    if (this.ships.length === 0) return false;
    return this.ships.every((ship) => ship.isSunk());
  }
}