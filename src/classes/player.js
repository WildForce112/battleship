import { gameBoard } from "./gameBoard";

export class Player{
  constructor(name = "Computer", isComputer = false){
    this.name = name;
    this.gameboard = new gameBoard();
    this.isComputer = isComputer;
  }
}