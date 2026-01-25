import "./styles.css";
import { Ship } from "./classes/ship";
import { Player } from "./classes/player";
import { Game } from "./classes/game";
import { Renderer } from "./render";
import { UI } from "./events"


const human = new Player("Dave");
// human.gameboard.populateBoard();
human.gameboard.addShip(new Ship(4), 'A', 1, "horizontal");
human.gameboard.addShip(new Ship(4), 'J', 4, "vertical");

const computer = new Player();
computer.gameboard.addShip(new Ship(4), 'B', 5, "horizontal");
computer.gameboard.addShip(new Ship(4), 'F', 5, "vertical");

const game = new Game(human, computer)
Renderer.init(game);

// // Renderer.clearBoard(game.human);

const ui = UI(game);
ui.startTurn();