console.log("Welcome to the FunctionAULiTY Calculator!");

let a = prompt("Enter first number:");
let b = prompt("Enter second number:");
let operation = prompt("Enter operation (+, -, *, /):");
a = Number(a);
b = Number(b);
let result;

    x = Math.random() 

if (x < 0.5) {   // 50% chance it work correctly,if x<0.1 then 10% chance of working correctly


    if (operation === "+") {
        alert("result " + (a + b));
    } else if (operation === "-") {
        alert("result " + (a - b));
    } else if (operation === "*") {
        alert("result " + (a * b));
    } else if (operation === "/") {
        alert("result " + (a / b));
    } else {
        alert("Invalid operation!");
    }


} else {


    if (operation === "+") {
        alert("result " + (a - b));
    } else if (operation === "-") {
        alert("result " + (a / b));
    } else if (operation === "*") {
        alert("result " + (a + b));
    } else if (operation === "/") {
        alert("result " + (a - b));
    } else {
        alert("Invalid operation!");
    }


}
