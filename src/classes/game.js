export class Game{
  constructor(player1, player2){
    this.player1 = player1;
    this.player2 = player2;
    this.currentPlayer = player1;
    this.opponentPlayer = player2;
  }
  switchPlayer(){
    this.opponentPlayer = this.currentPlayer;
    this.currentPlayer = this.currentPlayer === this.player1 ? this.player2 : this.player1;
  }
  gameOver(){
    if(this.player1.gameboard.allShipsSunk() || this.player2.gameboard.allShipsSunk()) return true;
    else return false;
  }
}
