// Exercise 1
const numbers = [1, 2, 3, 4, 5]

// 1. .map() method and Arrow Functions
// You are given an array of numbers. Use the .map() method and arrow function syntax to return a new array where every number is squared.
// Expected Input
// const numbers = [1, 2, 3, 4, 5];
// Expected Output
// [1, 4, 9, 16, 25]
const squaredNumbers = numbers.map(num => num ** 2)
console.log(squaredNumbers)

// 2..filter() method and Arrow Functions
// Given the same array of numbers, use the .filter() method and arrow function syntax to return a new array that only contains numbers greater than 2.
// Expected Input
// const numbers = [1, 2, 3, 4, 5];
// Expected Output
// [3, 4, 5]
const greaterThanTwo = numbers.filter(num => num > 2)
console.log(greaterThanTwo)

// 3. .forEach() method and Arrow Functions
// Use the .forEach() method and arrow function syntax to console log each number from the original numbers array.
// Expected Input
// const numbers = [1, 2, 3, 4, 5];
// Expected Output
// 1
// 2
// 3
// 4
// 5
numbers.forEach((number) => {
    console.log(number)
})

// 4. .find() method and Arrow Functions
// Use the .find() method and arrow function syntax to find the first number in the array that is divisible by 3.
// Expected Input
// const numbers = [1, 2, 3, 4, 5, 6];
// Expected Output
// 3
numbers.push(6)
const firstDivisibleBy3 = numbers.find(num => num % 3 === 0)
console.log(firstDivisibleBy3)

// 5.Chaining Methods
// Use a combination of .filter() and .map() to return a new array that contains the squares of the numbers greater than 2.
// Expected Input
// const numbers = [1, 2, 3, 4, 5];
// Expected Output
// [9, 16, 25]
const chainFilterAndMap = numbers.filter(num => num > 2).map(num => num ** 2)
console.log(chainFilterAndMap)
