// Task
// 1. 
    // Create an interface Person with properties like name, age, and email.
    // Implement this interface in a class Employee and add a method to display employee info
interface Person {
    name: string;
    age: number;
    email: string;
}

class Employee implements Person {
    constructor(public name: string, public age: number, public email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    displayInfo(): void {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Email: ${this.email}`);
    }
}

// Test the Employee class
const emp = new Employee("John Doe", 30, "john.doe@example.com");
emp.displayInfo();


// 2. 
    // Write a program that uses union types to handle different types of inputs (e.g., string or number)
    // You will hava a handleInput function that will take both string and number input, do something based on input type

function handleInput(input: string|number):void{
    if (typeof input === "string") {
        console.log(`"String input: ${input}"`)
    }else if (typeof input === "number") {
         console.log(`"Number input: ${input*input}"`)
    }
}
// Test the union type function
handleInput("Hello World");
handleInput(42);

// 3. 
    // Create an abstract class Shape with an abstract method calculateArea()
    // Extend it with classes like Circle and Rectangle
    // Implement calculateArea in child classes

abstract class Shape {
  public abstract calculateArea(): number;
}

class Rectangle extends Shape {
  public constructor(protected readonly width: number, protected readonly height: number) {
    super();
  }

  public calculateArea(): number {
    return this.width * this.height;
  }
}

class Circle extends Shape {
  public constructor(protected readonly radius: number) {
    super();
  }
  public calculateArea(): number {
    return this.radius * this.radius * Math.PI;
  }
}

// Test the shape classes
const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
