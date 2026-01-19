import { gameBoard } from "./gameBoard";

export class Player{
  constructor(name = "Computer"){
    this.name = name;
    this.gameboard = new gameBoard();
    if(this.name == "Computer") this.isComputer = true;
    else this.isComputer = false;
  }
}