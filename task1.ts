// Create a TypeScript program that calculates the area of a rectangle using type annotations
function calculateRectangleArea(length: number, width: number):number{
    return length*width;
}
const rectLength = 5;
const rectWidth = 4;
console.log(`Area is ${calculateRectangleArea(rectLength, rectWidth)}`);

// Write a function that takes a variable number of arguments 
// (using rest parameters) and returns their sum
function calculateSum(...number:number[]):number{
    return number.reduce((total, num) => total + num,0);
}
console.log(`Sum is ${calculateSum(1, 2, 3)}`);

// Create an enum for days of the week and print the current day
enum daysOfWeek {
    Sunday,
    Monday,
    Tuesday, 
    Wednesday, 
    Thursday, 
    Friday, 
    Saturday
}
const today = new Date();
const dayName = daysOfWeek[today.getDay()];
console.log(dayName);