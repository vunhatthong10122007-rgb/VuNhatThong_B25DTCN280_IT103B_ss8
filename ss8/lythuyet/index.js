const sum = (a, b) => {
    return a+b;
};

console.log("sum = ", sum(10, 20));
function greet(name) {
    return `helo${name}`;
}
function processUserInput(callback) {
    const name = `RE`;
    console.log(callback(name));
}
processUserInput(greet); 
// in ra helo RE

