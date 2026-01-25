import { gameBoard } from "./gameBoard";
import { Ship } from "./ship";

let gameboard;
beforeEach(() => {
  gameboard = new gameBoard();
})

test("Gameboard initialize with correct empty grid and no boat", () => {
  expect(gameboard.grid.includes(typeof Ship)).toBe(false);
  expect(gameboard.grid.length).toBe(10);
  expect(gameboard.ships.length).toBe(0);
  for (let row of gameboard.grid) {
    expect(row.length).toBe(10);
  }
})

test("Placing a ship horizontally on the gameboard", () => {
  const ship = new Ship(3);
  expect(gameboard.addShip(ship, 'A', 1, "horizontal")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.grid[0][0]).not.toBe(null);
  expect(gameboard.grid[0][1]).not.toBe(null);
  expect(gameboard.grid[0][2]).not.toBe(null);
})

test("Placing a ship vertically on the gameboard", () => {
  const ship = new Ship(4);
  expect(gameboard.addShip(ship, 'D', 4, "vertical")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.grid[0][3]).not.toBe(null);
  expect(gameboard.grid[1][3]).not.toBe(null);
  expect(gameboard.grid[2][3]).not.toBe(null);
  expect(gameboard.grid[3][3]).not.toBe(null);
})

test("Placing a ship out of bounds", () => {
  const ship1 = new Ship(3);
  const ship2 = new Ship(4);
  expect(gameboard.addShip(ship1, 'J', 1, "horizontal")).toBe(false);
  expect(gameboard.addShip(ship2, 'J', 1, "vertical")).toBe(false);
  expect(gameboard.ships.length).toBe(0);
})

test("Placing a ship overlapping another ship", () => {
  const ship1 = new Ship(3);
  const ship2 = new Ship(4);
  expect(gameboard.addShip(ship1, 'A', 1, "horizontal")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.addShip(ship2, 'A', 4, "vertical")).toBe(false);
  expect(gameboard.ships.length).toBe(1);
})

test("Receiving attach hits a ship", () => {
  const ship = new Ship(3);
  gameboard.addShip(ship, 'A', 1, "horizontal");
  const spy = jest.spyOn(ship, "hit");
  const result = gameboard.receiveAttack('B', 1);
  expect(result).toBe(true);
  expect(spy).toHaveBeenCalled();
})

test("Receiving a missed attack", () => {
  const ship = new Ship(3);
  gameboard.addShip(ship, 'A', 1, "horizontal");
  const result = gameboard.receiveAttack('J', 10);
  expect(result).toBe(false);
})

test("Checking missed shots are recorded", () => {
  gameboard.receiveAttack('E', 4);
  gameboard.receiveAttack('H', 7);
  expect(gameboard.missed).toContainEqual([3, 'E'.charCodeAt() - 65]);
  expect(gameboard.missed).toContainEqual([6, 'H'.charCodeAt() - 65]);
});

test("All ships sunk check", () => {
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);
  gameboard.addShip(ship1, 'A', 1, "horizontal");
  gameboard.addShip(ship2, 'F', 6, "vertical");
  gameboard.receiveAttack('A', 1);
  gameboard.receiveAttack('B', 1);
  gameboard.receiveAttack('F', 4);
  gameboard.receiveAttack('F', 5);
  gameboard.receiveAttack('F', 6);
  expect(gameboard.allShipsSunk()).toBe(true);
});

test("Not all ships sunk check", () => {
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);
  gameboard.addShip(ship1, 'A', 1, "horizontal");
  gameboard.addShip(ship2, 'F', 5, "vertical");
  gameboard.receiveAttack('A', 1);
  gameboard.receiveAttack('B', 2);
  gameboard.receiveAttack('F', 4);
  gameboard.receiveAttack('F', 5);
  expect(gameboard.allShipsSunk()).toBe(false);
});