let num1 = 3;
let num2= 5;

function sum(){
    console.log(num1 + num2);
}

function greet(){
    console.log("Hello there");
}

function today(){
    console.log("This is the third function")
}

setTimeout(sum, 1000);
setTimeout(greet, 2000);
setTimeout(today, 3000);

//Exit Ticket
/*
1. Asynchronous JavaScript and XML
2. Give an update on the page without having to reload the page
3. One pro of synchronous request is that it gives immediate respone right away. One con of synchrounous request is that there could be simple delays 
*/