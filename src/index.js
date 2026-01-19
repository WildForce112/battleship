import "./styles.css";
import { Ship } from "./classes/ship";
import { gameBoard } from "./classes/gameBoard";
import { Player } from "./classes/player";
import { Game } from "./classes/game";
import { Renderer } from "./render";

const player1 = new Player("Dave");
player1.gameboard.addShip(new Ship(4), 0, 0, "horizontal");
player1.gameboard.addShip(new Ship(4), 4, 0, "vertical");

const player2 = new Player();
const game = new Game(player1, player2)
Renderer.init(game);
