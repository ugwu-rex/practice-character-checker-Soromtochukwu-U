const readline = require('readline-sync');


let firstName = readline.question('What is your firstName? ');

function characterAtIndex(firstName) {
    let indexOf = readline.questionInt('Input a number to find the character at that index ')
    
    if (indexOf > -1 && indexOf < firstName.length ) {
        return `Character at index ${indexOf} is ${firstName[indexOf]}`
    }

    console.log(`Character not found, choose a number between 0 and ${firstName.length - 1 } to find the character at that index `)
    return characterAtIndex(firstName)
}

console.log(characterAtIndex(firstName))