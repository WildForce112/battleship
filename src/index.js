import "./styles.css";
import { Ship } from "./classes/ship";
import { Player } from "./classes/player";
import { Game } from "./classes/game";
import { Renderer } from "./render";
import { UI } from "./events"


const human = new Player("Dave");
// human.gameboard.populateBoard();
// human.gameboard.addShip(new Ship(4), 4, 4, "horizontal");
human.gameboard.addShip(new Ship(4), 4, 0, "vertical");

const computer = new Player();
computer.gameboard.addShip(new Ship(4), 4, 1, "horizontal");
// computer.gameboard.addShip(new Ship(4), 4, 5, "vertical");

const game = new Game(human, computer)
Renderer.init(game);
// Renderer.clearBoard(game.human);

const ui = UI(game);
ui.startTurn();