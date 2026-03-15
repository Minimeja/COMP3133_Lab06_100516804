let firstName: string = "Minilik";
let lastName: string = "Meja";

const greet = (first: string, last: string): void => {
    console.log(`Hello ${first} ${last}`);
};

greet(firstName, lastName);