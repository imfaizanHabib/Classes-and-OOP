/*class user {
    // Constructor runs automatically when you create a new object
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
    greet() {
        console.log(`Hi, i am ${this.name}, a ${this.role}.`)
    }
    
    login() {
        console.log(`${this.name} is logged in.`)
    }
}


class ProUser extends user {
    constructor(name, badgeColor) {
        super(name); // Pauses name up to the user class
        this.badgeColor = badgeColor;
    }

    showBadge() {
        return `${this.name} is shining with a ${this.badgeColor} badge!`
    }
}

const faizan = new user("Faizan Habib", "JavaScript Developer");
faizan.greet()
faizan.login()

// Inheritance (THe extends features)
class student extends user {
    constructor(name, major) {
        super(name, "student"); // Calls the parent constructor
        this.major = major
    }

    study() {
        console.log(`${this.name} is studying ${this.major}.`)
    }
}

const student1 = new student("Faizan Habib", "Computer Science");
student1.greet(); // Inherited from user
student1.study(); // Unique to student

// Putting it to work
class Person {
    constructor(name) {
        this.name = name;
    }

    // This is a method
    sayHi() {
        console.log(`My name is ${this.name}`)
    }
}
const user1 = new Person("Faizan Habib");
console.log(user1.sayHi())

// Static Method
class Admin extends user {
    // Overriding the parent login method
    static sayHi() {
        console.log("Welcome from the Admin class!");
    }
    login() {
        super.login() // You can still call the parent's version if you can
        console.log("Admin Dashboard Access Granted.")
    }
}

const myAdmin = new Admin("Faizan Habib"); 
myAdmin.login()
Admin.sayHi();

class Employee extends Person {
    constructor(name, salary) {
        super(name);
        this.salary = salary;
    }

    showSalary() {
        console.log(`${this.name} earns ${this.salary}.`)
    }
}

// THe power of "empty" inheritance
const dev = new Employee("Faizan Habib", 75000);
dev.showSalary();

class Note {
    constructor(title, tag) {
        this.title = title;
        this.tag = tag;
        
    }

    displayInfo() {
        return `Note: ${this.title} Tag: ${this.tag}.`
    }
}

// When i call "new", the constructor executes automatically
const myNote = new Note("JavaScript Basic", "Study");

// Calling the function
myNote.displayInfo();

// API Response
class APIResponse {
    constructor(statusCode, data, message) {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }

    displayInfo() {
        return `${this.statusCode}, ${this.data} and ${this.message} here.`
    }
}

// Usage in Express route
const response = new APIResponse(200, {name: "Faizan Habib"}, "User found");
response.displayInfo();
*/

// Parent must be at the top
/*class Animal {
    speak() {
        console.log("Some generic sound");
    }
}

// Now the child class can extend it
class Dog extends Animal {
    // We Overriding the parent speak method
    speak() {
        console.log("Woof!, woof!")
    }
}
class Cat extends Animal {
    // We Overriding the parent speak method
    speak() {
        super.speak()
        console.log("Meow")
    }
}

const myDog = new Dog();
myDog.speak();

const myCat = new Cat();
myCat.speak();
*/

// The Syntex: Static
class MathUtils {
    static calculateGst(price) {
        // This is a static method
        return price * 0.18; // 18% tax
    }
}

class UserValidator {
    static isStrongPassword(password) {
        console.log(password.length >= 8)
    }

    static password() {
        console.log("Password validation logic runining...");
    }

    static compareUsers() {
        return u1.name.length > u2.name.length ? u1.name : u2.name;
    }
}

// In my Express route
if (UserValidator.isStrongPassword("mypass123")) {
    const faizan = new UserValidator("Faizan Habib", "Gold");

    console.log("User successfully created for: ", faizan.name);

    // console.log(UserValidator.compareUsers(myuser, student1));
    // Use the variable 'faizan', not the class name
    console.log(faizan.name);

    UserValidator.password()
}

// I call it directly in the class name
MathUtils.calculateGst(1000);