function isValidPassword(text) {
    if( text.length >= 8 && text.includes("@")  && !text.includes(" ")){
        return `Valid`
    }else{
        return `Invalid`
    }
}

console.log(isValidPassword("Hello@gamil"));     // Valid
console.log(isValidPassword("Hello"));           // Invalid
console.log(isValidPassword("Hello @gmail"));    // Invalid
console.log(isValidPassword("Hello12345"));      // Invalid
console.log(isValidPassword("@12345678"));       // Valid