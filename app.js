/*const sayHello = require('./greet');

const message = sayHello('Jey');
console.log(message);


app.listen(8000, () => {
    console.log('Server is running on port 8000');
})*/


const express = require("express");
const app = express();
app.get("/",(req,res)=> {
    res.send ("Welcome to my backend");

});
//get api
app.get("/about",(req, res)=>{
    res.send("Students pages");
});

app.get("/students",(req,res)=>{
    const students = [
        {id: 1, name: "Jey"},
        {id: 2, name: "John"}
    ];
    res.json(students);

});
app.listen(8000);








