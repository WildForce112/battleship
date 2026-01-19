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
  expect(gameboard.addShip(ship, 0, 0, "horizontal")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.grid[0][0]).not.toBe(null);
  expect(gameboard.grid[0][1]).not.toBe(null);
  expect(gameboard.grid[0][2]).not.toBe(null);
})

test("Placing a ship vertically on the gameboard", () => {
  const ship = new Ship(4);
  expect(gameboard.addShip(ship, 3, 0, "vertical")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.grid[0][0]).not.toBe(null);
  expect(gameboard.grid[1][0]).not.toBe(null);
  expect(gameboard.grid[2][0]).not.toBe(null);
  expect(gameboard.grid[3][0]).not.toBe(null);
})

test("Placing a ship out of bounds", () => {
  const ship1 = new Ship(3);
  const ship2 = new Ship(4);
  expect(gameboard.addShip(ship1, 0, 9, "horizontal")).toBe(false);
  expect(gameboard.addShip(ship2, 0, 9, "vertical")).toBe(false);
  expect(gameboard.ships.length).toBe(0);
})

test("Placing a ship overlapping another ship", () => {
  const ship1 = new Ship(3);
  const ship2 = new Ship(4);
  expect(gameboard.addShip(ship1, 0, 0, "horizontal")).toBe(true);
  expect(gameboard.ships.length).toBe(1);
  expect(gameboard.addShip(ship2, 3, 0, "vertical")).toBe(false);
  expect(gameboard.ships.length).toBe(1);
})

test("Receiving attach hits a ship", () => {
  const ship = new Ship(3);
  gameboard.addShip(ship, 0, 0, "horizontal");
  const spy = jest.spyOn(ship, "hit");
  const result = gameboard.receiveAttack(0, 1);
  expect(result).toBe(true);
  expect(spy).toHaveBeenCalled();
})

test("Receiving a missed attack", () => {
  const ship = new Ship(3);
  gameboard.addShip(ship, 0, 0, "horizontal");
  const result = gameboard.receiveAttack(9, 9);
  expect(result).toBe(false);
})

test("Checking missed shots are recorded", () => {
  gameboard.receiveAttack(4, 4);
  gameboard.receiveAttack(7, 7);
  expect(gameboard.missed).toContainEqual([4, 4]);
  expect(gameboard.missed).toContainEqual([7, 7]);
});

test("All ships sunk check", () => {
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);
  gameboard.addShip(ship1, 0, 0, "horizontal");
  gameboard.addShip(ship2, 5, 5, "vertical");
  gameboard.receiveAttack(0, 0);
  gameboard.receiveAttack(0, 1);
  gameboard.receiveAttack(5, 5);
  gameboard.receiveAttack(4, 5);
  gameboard.receiveAttack(3, 5);
  expect(gameboard.allShipsSunk()).toBe(true);
});

test("Not all ships sunk check", () => {
  const ship1 = new Ship(2);
  const ship2 = new Ship(3);
  gameboard.addShip(ship1, 0, 0, "horizontal");
  gameboard.addShip(ship2, 5, 5, "vertical");
  gameboard.receiveAttack(0, 0);
  gameboard.receiveAttack(0, 1);
  gameboard.receiveAttack(5, 5);
  gameboard.receiveAttack(6, 5);
  expect(gameboard.allShipsSunk()).toBe(false);
});