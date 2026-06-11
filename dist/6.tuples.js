"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// A tuple is a typed array with a pre-defined length and types for each index.
let turple;
// turple=[1,true,"hi",4] //  throw error-  consist 4 elements
turple = [1, true, "hi",]; // orders of types matters
/*
// define our tuple
let ourTuple: [number, boolean, string];
// initialized incorrectly which throws an error
ourTuple = [false, 'Coding God was mistaken', 5];
*/
console.log(turple);
turple.push(4); // 4 will be added  but there is no type
console.log(turple);
// avoid this push behaviour make tuples as readOnly
let newTuples = [1, 2, "x"]; // here push wont work
// newTuples.push(x)=> thorows error
// named tuples
const graph = [55.2, 41.3];
// Destructuring Tuples
const [x, y] = graph;
// witout Destructuring 
/*
const x = graph[0];
const y = graph[1];
*/
