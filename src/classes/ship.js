export class Ship{
  constructor(length, orientation = null){
    if(typeof length !== "number" || isNaN(length)) throw new TypeError("Length must be a number")
    else if(length < 1 || length > 5) throw new RangeError("Length must be between 1 and 5");
    this.id = crypto.randomUUID();
    this.length = length;
    this.hits = 0;
    this.orientation;
  }
  hit(){
    if(!this.isSunk()) this.hits += 1;
  }
  isSunk(){
    return this.hits >= this.length;
  }
}