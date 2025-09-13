//1
class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    console.log(`Привет, меня зовут ${this.name}`);
  }
}

class Student extends Person {
  constructor(name, course) {
    super(name); 
    this.course = course;
  }

  introduce() {
    console.log(`Привет, меня зовут ${this.name}, и я учусь на ${this.course} курсе`);
  }
};

const student1 = new Student("Аня", 3);
student1.introduce(); 

console.log(Student.prototype);
console.log(Object.getPrototypeOf(Student.prototype)); 

//2
class Employee extends Person {
  constructor(name, position) {
    super(name);
    this.position = position;
  }

  introduce() {
    console.log(`Привет, меня зовут ${this.name}, я работаю на позиции ${this.position}`);
  }

  work() {
    console.log(`Я работаю на позиции ${this.position}`);
  }
};

const worker = new Employee("Иван", "Разработчик");
worker.introduce(); 
worker.work(); 

//3
const Vehicle = {
  move() {
    console.log("Транспорт движется");
  }
};

const Car = Object.create(Vehicle); 
Car.drive = function() {
  console.log("Машина едет по дороге");
};

Car.move();  
Car.drive(); 
