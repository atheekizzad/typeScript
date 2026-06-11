// TypeScript has a specific syntax for typing arrays.

const array:string[]=[]
array.push("nimal")
// array.push(45) => error
console.log(array)
//The readonly keyword can prevent arrays from being changed.
const names:readonly string[]=["nimal","kumar"]
// name.push("vimal") => error
console.log(names)
// Type Inference
// TypeScript can infer the type of an array if it has values.
const x=[1,2,3] // infered to number[]
// x.push("x") =>error
x.push(4) 
console.log(x)

const y=[1,"x",2,4.5] // infered union types -  const y= union types (type1 | type2 | ...)[].