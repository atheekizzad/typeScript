// explicit type annotations

let greet:string="Hi"
let counter:number=10
let scores:number[]=[1,2,3]
let user: { name: string; age: number; isAdmin: boolean } = {
  name: "Izzad",
  age: 22,
  isAdmin: false
};
console.log(greet)
console.log(counter)
console.log(scores)
console.log(user)
// Function with explicit parameter and return types
function greets(name: string): string {
  return `Hello, ${name}!`;
}

// TypeScript will ensure you pass the correct argument type
console.log(greets("Alice")) // OK
// greet(42); // Error: Argument of type '42' is not assignable to parameter of type 'string'

// type inference
// TypeScript infers 'string'
let username = "alice";

// TypeScript infers 'number'
let score = 100;

// TypeScript infers 'boolean[]'
let flags = [true, false, true];

// TypeScript infers return type as 'number'
function add(a: number, b: number) {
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
console.log(users.name);  // OK
// console.log(users.email); // Error: Property 'email' does not exist 
// json.parse return - type is any so carefull wehn used


// Type Safety in Action
// One of TypeScript's main benefits is catching type-related errors during development.
//  Type Mismatch Errors
// Explicit Type Mismatch
let usernames: string = "alice";
// Uncommenting the next line would cause a TypeScript error
 //usernames = 42; // Error: Type 'number' is not assignable to type 'string'
// Implicit Type Mismatch
// Implicit Type Mismatch Example
let marks = 100;  // TypeScript infers 'number'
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
JSON.parse('123');           // number
JSON.parse('"hello"');       // string
JSON.parse('true');          // boolean
JSON.parse('[1,2,3]');       // array
JSON.parse('{"x":10}');      // object
JSON.parse('null');          // null

// Using any -  disables TypeScript's type checking.

// 2. Variables declared without initialization
let something;  // Type is 'any' or let something:any
something = 'hello';
something = 42;  // No error
console.log(something);

// Safer alternatives to any
// a) Use specific types

// b) Use unknown if you don’t know yet
let datas: unknown = JSON.parse('{"name":"Alice"}');

// You must check before using
if (typeof datas === "object" && datas !== null) {
  console.log((datas as { name: string }).name);
}
//as is a type assertion in TypeScript
//We tell TypeScript:
// “Trust me, data is an object with a property name of type string”
// as - “Trust me, I know the type of this value.”
/*
syntax : value as Type
value → the variable you want to assert
Type → the type you are telling TypeScript this value has
*/
// c) Use generics with JSON.parse (modern approach)
// A generic function in TypeScript is a function that can work with many types, not just one specific type.
// syntax
/*
function functionName<T>(param: T): T {
  // Use param here
  return param;
}
<T> → type parameter (placeholder for a type)
param: T → the parameter has type T
: T → the function returns type T
T can be any type you specify when calling the function
*/
/*
example :
function identity<T>(value: T): T {
  return value;
}
const num = identity<number>(42);       // num is number
const text = identity<string>("Hello"); // text is string
*/
type User = { name: string; age: number }; // type User → defines a custom type called User
const user1: User = { name: "Izzad", age: 22 }; // ✅ OK EX
const user2: User = { name: "Ali", age: 30 };   // ✅ OK EX

function parseJSON<T>(json: string): T {
  return JSON.parse(json) as T; // → type assertion
  /*
  JSON.parse returns any by default
as T tells TypeScript: “Trust me, this is of type T”
TypeScript now checks types safely
  */
}

const datass = parseJSON<User>('{"name":"Alice","age":30}');
/*
datass is now a constant variable
Its TypeScript type is User, because of the <User> type we specified
We can now safely access:
 */
console.log(datass.name); // ✅ Type-safe