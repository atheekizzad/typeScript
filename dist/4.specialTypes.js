"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. any
//Setting a variable to the special type any disables type checking:
let v = true;
v = 45;
console.log(v);
// 2.unknown
// The unknown type is a type-safe counterpart of any.
/*
Key differences between unknown and any:
    unknown must be type-checked before use
    You can't access properties on an unknown type without type assertion
*/
// example on previous file
// 3.never
/*
The never type represents the type of values that never occur.
It's used to indicate that something never happens or should never happen.
*/
function throwError(message) {
    throw new Error(message);
}
//let y: never = true;  Type 'boolean' is not assignable to type 'never'.
// 4. undefined & null
let y = undefined;
console.log(typeof y);
let z = null;
console.log(typeof z);
//let z: null = 10;
//console.log(z); - Type '10' is not assignable to type 'null'.
