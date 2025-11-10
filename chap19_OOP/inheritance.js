// sharing behavious between classes through parent child relationships
class Car {
  constructor(brand) {
    this.brand = brand;
  }
  start() {
    console.log(`${this.brand} car started.`);
  }
}

class ElectricCar extends Car {
  constructor(brand, batteryLife) {
    super(brand); // call parent constructor
    this.batteryLife = batteryLife;
  }

  charge() {
    console.log(`${this.brand} is charging... Battery: ${this.batteryLife}%`);
  }
}

const tesla = new ElectricCar("Tesla", 95);
tesla.start();   // Tesla car started.
tesla.charge();  // Tesla is charging... Battery: 95%
