const kelvin = 293; // Write a variable named kelvin equal to 293 and this will stay constant.

const celsius = kelvin - 273; // Write a variable named celsius that is equal to kelvin - 273. 

let newton = Math.floor(celsius * (33 / 100));

let fahrenheit = Math.floor(celsius * (9 / 5) + 32);  // Write a variable named fahrenheit equal to celsius times (9/5) + 32. Declare the variable type with 'let' in order to change its value. Use the Math.floor() method to round down the fahrenheit temperature.

console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.`);
console.log(`The temperature is ${newton} degrees Newton.`);