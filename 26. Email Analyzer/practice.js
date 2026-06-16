let email = "aditya@gmail.com"
let index = email.indexOf("@")

let username = email.slice(0, index);
let domain = email.slice(index + 1);


console.log("Username:", username);
console.log("Domain:", domain);