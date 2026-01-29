import "./styles.css";
import { Ship } from "./classes/ship";
import { Player } from "./classes/player";
import { Game } from "./classes/game";
import { Renderer } from "./render";
import { UI } from "./events"


(function(){
  const human = new Player("William");
  human.gameboard.addShip(new Ship(4), 'A', 1, "horizontal");

  const computer = new Player();
  computer.gameboard.addShip(new Ship(4), 'A', 1, "horizontal");

  const game = new Game(human, computer)

  const ui = UI(game);
  ui.init();
})();

