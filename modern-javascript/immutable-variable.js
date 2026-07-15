// Why I use such complex English???

// mutable? ->comes from mutation.
// mutation = change

// immutable -> cannot change.

const name = 'jack'
// name = 'john' // Unchanget TypeError: Assignment to constant variable.

// In the above example, it's not possible to re-assign a new value to the variable 'name'

// Re-assignment does not work with primitive data-types

// Primitive Data-Types
// 1. Boolean
// 2. String
// 3. number (technically Integer, Float)
// 4. Underfined
// 5. Null
// You don't really have to remember the ones below
// 6. BigInt
// 7. Symbol

// But Re-assignment works with Non-primitive Data Type (A.K.A Complex Data Type)

// Complex Data Types
// 1. Arrays []
// 2. Objects {}

// What does 'works' mean? You technically, cannot re-assign a new array or object, but you can change the contents.

// For a example, pushing a new item into an existing array.

const list = ['apple', 'orange']
list.push('mango')
console.log(list) // ['apple', 'orange', 'mango']

// There , the above example, you clearly changed the const variable content
// It was supposed to be just apple and orange
// But you added mango by using .push() array function.

// Now, we talk about Objects

// You can also 'change' objects that are constants.

const student = {
    name: 'Ze Yu',
    age: 18
}
student.age = 21;
student.hobby = 'taekwondo' // You can even add a new fuild into the object
console.log(student.age) // 21
console.log(student.hobby) // teakwondo

// But you cannot re-assign a new object
student = {
    name: 'Sky',
    age: '18'
}
// TypeError: Attempted to assign to readonly property.

