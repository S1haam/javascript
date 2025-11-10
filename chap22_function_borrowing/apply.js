// const person1 = {
//   fullName: function () {
//     console.log(this.firstName + " " + this.lastName);
//   },
// };

// const person2 = {
//   firstName: "Sihaam",
//   lastName: "Ibraahim",
// };

// // Using apply to borrow fullName
// person1.fullName.apply(person2);


const person = {
  fullName: function (city, country) {
    console.log(`${this.firstName} ${this.lastName} from ${city}, ${country}`);
  },
};

const person2 = {
  firstName: "Ali",
  lastName: "Muse",
};

// Using call()
person.fullName.call(person2, "London", "UK");

// Using apply()
person.fullName.apply(person2, ["London", "UK"]);


