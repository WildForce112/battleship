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
  addShip(ship, char, num, orientation){
    if(this.isOutOfBound(ship, char, num, orientation)){
      // console.log("Ship is out of bounds");
      return false;
    }
    if(this.isOverLapped(ship, char, num, orientation)){
      // console.log("Ship is overlapsed with another ship");
      return false;
    }
    ship.orientation = orientation;
    this.ships.push(ship);
    char = (char.charCodeAt() - 65);
    num = num - 1;
    if(orientation === 'horizontal'){
      for(let i = 0; i < ship.length; i++){
        this.grid[num][char + i] = ship;
      }
    }
    else{
      for(let i = 0; i < ship.length; i++){
        this.grid[num - i][char] = ship;
      }
    }
    return true;
  }
  isOutOfBound(ship, char, num, orientation){
    char = (char.charCodeAt() - 65);
    num = num - 1;
    if(orientation === 'horizontal'){
      return char + (ship.length - 1) > 9
    }
    else return num - (ship.length - 1) < 0
  }
  isOverLapped(ship, char, num, orientation){
    char = (char.charCodeAt() - 65);
    num = num - 1;
    if(orientation === 'horizontal'){
      for(let i = 0; i < ship.length; i++){
        if(this.grid[num][char + i] !== null) return true;
      }
    }
    else{
      for(let i = 0; i < ship.length; i++){
        if(this.grid[num - i][char] !== null) return true;
      }
    }
    return false;
  }
  receiveAttack(char, num){
    char = (char.charCodeAt() - 65);
    num = num - 1;
    const gotHit = this.grid[num][char];
    if(gotHit === null){
      this.missed.push([num, char]);
      return false;
    }
    gotHit.hit();
    // console.log("Hit ship at", String.fromCharCode(char + 65), num);
    return true;
  }
  clearBoard(){
    this.grid = Array.from({ length: 10}, () => Array(10).fill(null));
    this.ships = [];
    this.missed = [];
  }
  checkEmptyBoard(){
    if(this.ships == []) return true;
    else return false;
  }
  populateBoard(){
    // clearBoard();
    const shipLengths = [2,2,2,2,3,3,3,4,4,5];
    shipLengths.forEach((l) => {
      let char = String.fromCharCode(Math.floor(Math.random() * 10 + 65));
      let num = Math.floor(Math.random() * 10) + 1;
      let orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
      const ship = new Ship(l);
      while(!this.addShip(ship, char, num, orientation)){
        char = String.fromCharCode(Math.floor(Math.random() * 10 + 65));
        num = Math.floor(Math.random() * 10) + 1;
        orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
      }
    })
  }
  allShipsSunk() {
    if (this.ships.length === 0) return false;
    return this.ships.every((ship) => ship.isSunk());
  }
}