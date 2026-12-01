// The Anatomy of a Class
/*class user {
  // Constructor: Run automatically when you create a new object
  constructor(name, role) {
    this.name = name;
    this.role = role;
  }

  // Method: A function that belongs to the class
  greet() {
    console.log(`Hi, I'm ${this.name}, a ${this.role}.`);
  }

  login() {
    console.log(`${this.name} has logged in.`);
  }
}

// Now this will work because 'User' matches exactly
// The Child extended class
class ProUser extends user {
  constructor(name, badgeColor) {
    super(name); // Passes 'name' up to the user class
    this.badgeColor = badgeColor;
  }
  showBadge() {
    console.log(`${this.name} is shining with a ${this.badgeColor} badge!`);
  }
}

// Creating an "Instance" (Object) from the blueprint
const faizan = new user("Faizan Habib", "JavaScript Developer");
faizan.greet();
faizan.login();

// Inheritance (The extands features)
class Student extends user {
  constructor(name, major) {
    super(name, "Student"); // Calls the parent constructor
    this.major = major;
  }

  study() {
    console.log(`${this.name} is studying ${this.major}`);
  }
}

const student1 = new Student("Usman", "Computer Science");
student1.greet(); // Inherited from User
student1.study(); // Unique to student

// Putting it to work
class Person {
  constructor(name) {
    this.name = name;
  }

  // This is a method
  sayHi() {
    return `My name is ${this.name}`;
  }
}
const user1 = new Person("Faizan Habib");

console.log(user1.sayHi());


// Static Method
class Admin extends user {
  // Overriding the parent's login method
  static sayHi() {
    console.log("Welcome from the Admin class!");
  }
  login() {
    super.login(); // You can still call the parent's version if you can
    console.log("Admin Dashboard Access Granted.");
  }
}
const myAdmin = new Admin("Faizan Habib");
faizan.login(); // Inherited from User
// myAdmin.login();
Admin.sayHi();
// faizan.showBadge(); // Unique to ProUser

class Employee extends Person {
  constructor(name, salary) {
    super(name); // Tis is mandatory
    this.salary = salary;
  }

  showSalary() {
    return `${this.name} earns ${this.salary} PKR.`;
  }
}

// The Power of "Empty" Inheritance
const dev = new Employee("Faizan Habib", 75000);
dev.showSalary();

// The Anatomy of a constructor
class Note {
  constructor(title, tag) {
    // 'this' refers to the specific note being created
    this.title = title;
    this.tag = tag;
    this.createdAt = new Date(); // You can also set defaults!
  }

  displayInfo() {
    console.log(`Note: ${this.title} [Tag: ${this.tag}]`);
  }
}

// When i call 'new', the constructor executes automatically
const myNote = new Note("JavaScript Basic", "Study");

// CALLING the function
myNote.displayInfo();

// API Responses
class APIResponse {
  constructor(statusCode, data, message) {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }

  displayInfo() {
    return `My ${this.statusCode}, ${this.data} and ${this.message} here.`;
  }
}

// Usage in a Express route
const response = new APIResponse(200, { name: "Faizan Habib" }, "User found");
response.displayInfo();
*/
// Parent must be at the top
class Animal {
    speak() {
        console.log("Some generic sound");
    }
}

// Now the Child class can extend it
class Dog extends Animal {
    // We overriding the parent's speak method
    speak() {
        console.log("Woof!, woof!");
    }
}

class Cat extends Animal {
    speak() {
        super.speak()
        console.log("Meow");
    }
}
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

const myDog = new Dog();
myDog.speak()

const myCat = new Cat();
myCat.speak()

// The Syntax: Static
class MathUtils {
  static calculateGst(price) {
    // This is a static method
    return price * 0.18; // 18% tax
  }
}
class UserValidator {
  static isStrongPassword(password) {
    return password.length >= 8;
  }

  static password() {
    console.log("Password validation logic running...");
  }

  static compareUsers() {
    return u1.name.length > u2.name.length ? u1.name : u2.name;
  }
}

// In my Express route:
if (UserValidator.isStrongPassword("mypass123")) {
  const faizan = new UserValidator("Faizan Habib", "Gold");

  console.log("User successfully created for:", faizan.name);

  // console.log(UserValidator.compareUsers(myuser, student1));
  // Use the variable 'faizan', not the class name
  console.log(faizan.name);

  UserValidator.password();
}

// I call it directly on the class name
console.log(MathUtils.calculateGst(1000));
