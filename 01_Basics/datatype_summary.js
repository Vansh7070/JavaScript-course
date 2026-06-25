// there are two types of data type in the javascript

// 1. primitive data type

//it has 7 types
// 1. string
// 2. number
// 3. boolean
// 4. null
// 5. undefined
// 6. symbols
// 7. bigInt

const score = 100;
const scoreValue = 100.3;

const isLoggedIn = false;
const outsideTemp = null;

const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId);

const bigNumber = 788948588n;

//non prinitive datatype

//arrays, objects, functions

const cartoon = ["tom", "doremon","hatori"];
let myObj = {
    name : "Vansh",
    age : 20,
}

const myFunction = function(){
    console.log("hello World!...");
    console.log(myFunction);
    
}

// https://262.ecma-international.org/5.1/#sec-11.4.3
