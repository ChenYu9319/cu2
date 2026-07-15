// Destructuring Objects (exam有考)

// You can destructure objects into smaller parts (individual variable) by using the Destructuring Assigment Operator

// Example WITHOUT destructuring

const user = {
    name: 'John Doe',
    age: 25
}

const name = user.name
const age = user.age

console.log(name) // John Doe
console.log(age) // 25

// Example, WITH destructuring

const anotherUser = {
    anotherName: 'Han Chuan',
    anotherAge: 25
}
const { anotherName, anotherAge } = anotherUser // This is the destructuring

console.log(anotherName) // Han Chuan
console.log(anotherAge) // 25

// Basically , it's a fancy way to ectractingg values into individual variables.

const student = {
    studentName: "Alicia",
    studentAge: 18,
    studentGrade: "Diploma"
}

// Destructure the above student for me, and output their values.

const { studentName, studentAge, studentGrade } = student
console.log(studentName)
console.log(studentAge)
console.log(studentGrade)

// Destructuring a Nested Object

const player = {
    playerName: "Lee Sang-Hyeok",
    playerAge: 30,
    playerGame: "League of Legends",
    team: {
        teamName: "T1",
        position: "Mid Laner"
    } // There values inside 'team', a nested object inside player can also be extracted by using the destructuring operator
}

//                                         Here is how you do it
const { playerName, playerAge, playerGame, team: { teamName, position } } = player

console.log(teamName)
console.log(position)

// Destructuring Arrays

const colors = ['red', 'green', 'yellow']

const [firstColor, secondColor, thirdColor ] = colors

console.log(firstColor) // red
console.log(secondColor) // green
console.log(thirdColor) // yellow

// But sir, can you use any other words to represent the colors?

const [lalala, lululu, lelele] = colors

console.log(lalala)
console.log(lululu)
console.log(lelele)

// YES! YOU CAN!!!

// Can you skip a position in an array?

const [iWantFirstOne, ,butSkipSecondOne] = colors

console.log(iWantFirstOne) // red
console.log(butSkipSecondOne) // yellow

// No green ;(

// Destructuring Function Paremeters

//WITHOUT destructuring Function Parameters
function greetPerson(person){
    console.log(`Hello, ${person.name}. You are ${person.age} years old`)
}
const person= {
    personName: "Ming Zhi",
    personAge: 18
}
greetPerson(person)

// WITH Destructuring Function Parameters
//                 You are directly destructuring the argument
function destructureGreetPerson({ personName, personAge }){
    // Notice you do not have to specify person object anymore
    console.log(`Hello, ${personName}. You are ${personAge} years old`)
}
destructureGreetPerson(person)

// Default Values with Destructuring

// Using the 'person' object as an example, we can destructure and if there is a field with no actual value from the orogonal object
// It's possibel to give it a default value.

const { personName, personAge, profession = 'student' } = person
console.log(personName); // Ming Zhi
console.log(personAge); // 18
console.log(profession); // student

// Default Values for Array destructuring

const fruits = ['apple', 'orange']

const [firstFruit, secondFruit, thirdFruit = 'strawberry'] = fruits

console.log(firstFruit)
console.log(secondFruit)
console.log(thirdFruit)