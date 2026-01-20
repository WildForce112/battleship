import "./styles.css";
import { Ship } from "./classes/ship";
import { gameBoard } from "./classes/gameBoard";
import { Player } from "./classes/player";
import { Game } from "./classes/game";
import { Renderer } from "./render";
import { handleEvent } from "./events"


const player1 = new Player("Dave");
player1.gameboard.populateBoard();
// player1.gameboard.addShip(new Ship(4), 4, 4, "horizontal");
// player1.gameboard.addShip(new Ship(4), 4, 0, "vertical");

const player2 = new Player();
player2.gameboard.addShip(new Ship(4), 4, 1, "horizontal");
player2.gameboard.addShip(new Ship(4), 4, 5, "vertical");

const game = new Game(player1, player2)
Renderer.init(game);
handleEvent();
// Renderer.clearBoard(game.player1);
