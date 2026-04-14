const express = require('express');
const app = express();
const Db = require('./db')
require('dotenv').config();
const bodyparser = require('body-parser');
app.use(bodyparser.json()); //req.body

const PORT = process.env.PORT || 3001;


app.get('/', (req, res) => {
    res.send("Welcome to The Local mart")
})

//Import router path
const userRoute = require('./Routes/personRoute')
const productRoute=require('./Routes/productsRoute')

app.use('/user', userRoute);
app.use('/product',productRoute)




app.listen(PORT, () => {
    console.log("listening on port 3001")
})