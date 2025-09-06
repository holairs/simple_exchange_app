const express = require('express')
const app = express()
const routes = require("./routes/user_routes");

app.use(express.json());
app.use('/', routes);

const port = 3000;
app.listen(port)
console.log(`Corriendo en el puerto: ${port}...`);
