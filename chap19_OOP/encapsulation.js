// grouping data and methods that operate on the data within objects

//  without
class BankAccount {
  constructor(owner, balance) {
    this.owner = owner;
    this.balance = balance; // public property
  }
}

const account = new BankAccount("Sihaam", 1000);

// anyone can change balance directly 😟
account.balance = -999999;

console.log(account.balance); // Output: -999999


// with plus private 
class BankAccount {
  #balance; // private property

  constructor(owner, balance) {
    this.owner = owner;
    this.#balance = balance;
  }

  // Public method to get the balance
  getBalance() {
    return this.#balance;
  }

  // Public method to deposit money safely
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposited £${amount}.`);
    } else {
      console.log("Deposit must be positive.");
    }
  }

  // Public method to withdraw money safely
  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrew £${amount}.`);
    } else {
      console.log("Insufficient funds!");
    }
  }
}

const account = new BankAccount("Sihaam", 1000);

account.deposit(500);    // Deposited £500.
account.withdraw(200);   // Withdrew £200.

console.log(account.getBalance()); //  1300

console.log(account.#balance);     //  Error! Private field

