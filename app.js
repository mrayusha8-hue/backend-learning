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

app.get("/about",(req, res)=>{
    res.send("Students pages");
});
app.listen(8000);






