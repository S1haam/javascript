// hiding complex details and exposing only necessary parts of the object

// without
// class CoffeeMachine {
//   start() {
//     console.log("Starting the coffee machine...");
//   }
//   grindBeans() {
//     console.log("Grinding beans...");
//   }
//   boilWater() {
//     console.log("Boiling water...");
//   }
//   brewCoffee() {
//     console.log("Brewing coffee...");
//   }
// }

// const machine = new CoffeeMachine();
// machine.start();
// machine.grindBeans();
// machine.boilWater();
// machine.brewCoffee();

// with
class CoffeeMachine {
  // private methods (hidden details)
  #grindBeans() {
    console.log("Grinding beans...");
  }

  #boilWater() {
    console.log("Boiling water...");
  }

  #brewCoffee() {
    console.log("Brewing coffee...");
  }

  // public method (simple interface)
  makeCoffee() {
    console.log("Starting the coffee machine...");
    this.#grindBeans();
    this.#boilWater();
    this.#brewCoffee();
    console.log("☕ Coffee is ready!");
  }
}

const machine = new CoffeeMachine();
machine.makeCoffee(); // user only calls one method!


