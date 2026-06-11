// The most basic types in TypeScript are called primitives.

//Here are the three primitive types you'll use most often:

// 1. boolean
 // isActive can only store true or false.
let isActive:boolean=true
// isActive = "yes"; // ❌ Error
let isPermission:boolean=false

console.log(isActive)
console.log(isPermission)

// 2.Number
//Represents both integers and floating-point numbers.
//TypeScript uses the same number type for all numeric values.
let decimal: number = 6;
let hex: number = 0xf00d;      // Hexadecimal
let binary: number = 0b1010;   // Binary
let octal: number = 0o744;     // Octal
let float: number = 3.14;      // Floating point
console.log(decimal);
console.log(hex);
console.log(binary);
console.log(octal);
console.log(float);

// 3.string
//Can use single quotes ('), double quotes ("), or backticks (`) for template literals.

let color: string = "blue";
let fullName: string = 'John Doe';
let age: number = 30;
let sentence: string = `Hello, my name is ${fullName} and I'll be ${age + 1} next year.`;

console.log(color);
console.log(fullName);
console.log(age);
console.log(sentence);

//Here are the two primitive types you'll use less often:

// 4. bigint

// Represents whole numbers larger than 2power53 - 1.(2^53 - 1)
// 9007199254740991=MAX_SAFE_INTEGER.
//Use the n suffix to create a bigint. or use BigInt(value)
// BigInt type examples (ES2020+)
const bigNumber: bigint = 9007199254740991n;
const hugeNumber = BigInt(9007199254740991); // Alternative syntax
console.log(bigNumber);
console.log(hugeNumber);

// 5.symbol

//Creates unique identifiers.
//Useful for creating unique property keys and constants.
// In JavaScript and TypeScript, a Symbol is a special unique value.
const uniqueKey: symbol = Symbol('description'); // Now uniqueKey is a unique identifier. Think of it like a secret key.
// Using it as an object key
// Use the symbol value as the property key.
const obj = {
  [uniqueKey]: 'This is a unique property'
};
// internally 
/*
obj
 └─ Symbol(description) → "This is a unique property"
*/

console.log(obj[uniqueKey]); // "This is a unique property" , 

// Symbol('a') !== Symbol('a') important Rule
/*
const a = Symbol("id");
const b = Symbol("id");
console.log(a === b); // false
*/
// So every Symbol is unique.
// Why use Symbols? Because they prevent name conflicts.
/*
ex :
const obj = {
  id: 1
};
Another developer might also add:
obj.id = 2; Conflict happens.
But with symbols:
const id1 = Symbol("id");
const id2 = Symbol("id");

obj[id1] = 1;
obj[id2] = 2;
*/
// another examples
const userId:symbol=Symbol('userId')
const user={
    name:"izzad",
    age:56,
    [userId]:10
}

console.log(user.name);       // izzad
console.log(user[userId]);    // 10
console.log(Object.keys(user));//["name", "age"]