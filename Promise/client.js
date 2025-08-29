const api1 = require("./server");

async function handleapi1() {
    try {
        console.log(
            "All the dependable line of codes are wrapped in async function,\nwhich makes the line of codes written below the await function to wait till the promise is resolved...."
        );
        console.log(
            "These lines of code were written above the await function inside the async function...\n\n"
        );
        const res = await api1();
        console.log(
            "These lines are being executed after tyeh promise is resolved..."
        );
        console.log("the response data is :-", res, "\n\n");
    } catch {
        console.error("Error:-", err);
    }
}

console.log(
    "\n\nHello this is client , now i will be calling the api1 function whose promise is handled by handleapi1() ...\n\n"
);
handleapi1();
console.log(
    "These lines of code doesn't wait for the api1 to complete,\nsince these lines are out of the async function the control is given back to the parent function\nand the async function is added to the callback queue...\n\n"
);
