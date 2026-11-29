const sayHello = require('./greet');

const message = sayHello('Jey');
console.log(message);


app.listen(8000, () => {
    console.log('Server is running on port 8000');
})