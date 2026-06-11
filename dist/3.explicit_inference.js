"use strict";
// explicit type annotations
Object.defineProperty(exports, "__esModule", { value: true });
let greet = "Hi";
let counter = 10;
let scores = [1, 2, 3];
let user = {
    name: "Izzad",
    age: 22,
    isAdmin: false
};
console.log(greet);
console.log(counter);
console.log(scores);
console.log(user);
// Function with explicit parameter and return types
function greets(name) {
    return `Hello, ${name}!`;
}
// TypeScript will ensure you pass the correct argument type
console.log(greets("Alice")); // OK
// greet(42); // Error: Argument of type '42' is not assignable to parameter of type 'string'
// type inference
// TypeScript infers 'string'
let username = "alice";
// TypeScript infers 'number'
let score = 100;
// TypeScript infers 'boolean[]'
let flags = [true, false, true];
// TypeScript infers return type as 'number'
function add(a, b) {
    return a + b;
}
// Log the values to see them in the output
console.log(username);
console.log(score);
console.log(flags);
console.log(add(5, 3));
// TypeScript infers the shape of the object
const users = {
    name: "Alice",
    age: 30,
    isAdmin: true
};
// TypeScript knows these properties exist
console.log(users.name); // OK
// console.log(users.email); // Error: Property 'email' does not exist 
// json.parse return - type is any so carefull wehn used
// Type Safety in Action
// One of TypeScript's main benefits is catching type-related errors during development.
//  Type Mismatch Errors
// Explicit Type Mismatch
let usernames = "alice";
// Uncommenting the next line would cause a TypeScript error
//usernames = 42; // Error: Type 'number' is not assignable to type 'string'
// Implicit Type Mismatch
// Implicit Type Mismatch Example
let marks = 100; // TypeScript infers 'number'
// Uncommenting the next line would cause a TypeScript error
// marks = "high";  // Error: Type 'string' is not assignable to type 'number'
// In JS
/*
// This is valid JavaScript
function add(a, b) {
return a + b;
}
console.log(add("5", 3)); // Returns "53" (string concatenation)
*/
// TypeScript catches these issues at compile time:
/*
// Function that adds two numbers
function addNumbers(a, b) {
    return a + b;
}
// This would cause a TypeScript error if uncommented:
// const result = addNumbers("5", 3);
 */
// When TypeScript Can't Infer Types
/*
While TypeScript's type inference is powerful, there are cases where it can't determine the correct type.
In these situations, TypeScript falls back to the any type, which disables type checking.
*/
// 1. JSON.parse returns 'any' because the structure isn't known at compile time
const data = JSON.parse('{ "name": "Alice", "age": 30 }');
console.log(typeof data);
// Even though TypeScript thinks data: any (compile-time), at runtime JavaScript sees it as an object.
/*
TypeScript is compile-time only:
At compile time, TypeScript cannot know what string is passed to JSON.parse
Therefore, it cannot infer a specific type safely
*/
// because
JSON.parse('123'); // number
JSON.parse('"hello"'); // string
JSON.parse('true'); // boolean
JSON.parse('[1,2,3]'); // array
JSON.parse('{"x":10}'); // object
JSON.parse('null'); // null
// Using any disables TypeScript's type checking.
// 2. Variables declared without initialization
let something; // Type is 'any' or let something:any
something = 'hello';
something = 42; // No error
console.log(something);
// Safer alternatives to any
// a) Use specific types
// b) Use unknown if you don’t know yet
let datas = JSON.parse('{"name":"Alice"}');
// You must check before using
if (typeof datas === "object" && datas !== null) {
    console.log(datas.name);
}
const user1 = { name: "Izzad", age: 22 }; // ✅ OK EX
const user2 = { name: "Ali", age: 30 }; // ✅ OK EX
function parseJSON(json) {
    return JSON.parse(json); // → type assertion
    /*
    JSON.parse returns any by default
  as T tells TypeScript: “Trust me, this is of type T”
  TypeScript now checks types safely
    */
}
const datass = parseJSON('{"name":"Alice","age":30}');
/*
datass is now a constant variable
Its TypeScript type is User, because of the <User> type we specified
We can now safely access:
 */
console.log(datass.name); // ✅ Type-safe
