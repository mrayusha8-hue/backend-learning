/*console.log("Hello World");
let name = "John Doe";
let age = 30;
let marks = 85;

console.log("Name: " + name);
console.log("Age: " + age);
console.log("Marks: " + marks);


//Arrays
const users = [
    {name: "Alice", age:25},
    {name: "Bob", age:30}];

    const adults = users.filter(user => user.age >=18);
    console.log("Adults:", adults);


//Object methods
const student ={
    name: "Jane",
    age: 22
};
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));
console.log(Object.assign({}, student, {grade: "A"}));

//destructuring
const student = {
    name: "Ram",
    age: 20,
    course: "Computer Science"
};
const {name, age} = student;
console.log(name);
console.log(age);


const {name, email} = req.body;

// string methods
let name = " potato ";
console.log(name.trim());
console.log(name.toUpperCase());
console.log(name.toLowerCase());
console.log(name.includes("potato"));
console.log(name.startsWith("p"));
console.log(name.split(" "));,l.

let name = "Sim";
let age = 25;
console.log(`My name is ${name} and I am ${age} years old.`);


//PROMISES
const myPromise = new Promise((resolve, reject) => {
    let success = true;
    if(success) {
        resolve("Promise resolved successfully!");
    } else {
        reject("Promise rejected!");
    }
});

myPromise.then((message) => {
    console.log(message);
}).catch((error) => {
    console.log(error);
});


function getData() {
    return new Promise(resolve => {
        resolve("Data received");
    });
}

async function displayData() {
    const result = await getData();

    console.log(result);
}

displayData();*/
