console.log("JaaScript File is Working");

let xhr = new XMLHttpRequest();
XPathResult.open("GET", "data.json");
xhr.onload = function(){
    console.log(xhr.status);
    console.log(xhr.responeText);
}
xhr.onreadystatechange = function(){
    console.log(xhr.readyState);
}
xhr.send();


let dogRequest = new XMLHttpRequest();
dogRequest.open("Get", "https://dog.ceo/api/breeds/image/random");
dogRequest.onload = function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responeText);
xhr.onreadystatechange = function(){
    console.log(dogRequest.readyState);
}}
dogRequest.send();

//Exit Ticket
/*
1.
2.
3.
4.
*/