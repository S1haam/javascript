let age = 19;

switch (true) {
  case age < 13:
    console.log("Child");
    break;
  case age >= 13 && age <= 19:
    console.log("Teenager");
    break;
  case age >= 20 && age < 60:
    console.log("Adult");
    break;
  case age >= 60:
    console.log("Senior");
    break;
  default:
    console.log("Invalid age");
}
