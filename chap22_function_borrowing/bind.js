const student = {
  name: "Lina",
  sayHi: function () {
    console.log("Hi " + this.name);
  },
};

const teacher = { name: "Mr. Ahmed" };

const sayHiToTeacher = student.sayHi.bind(teacher);

sayHiToTeacher(); 
