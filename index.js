const express = require('express')
const mongoose = require('mongoose');
const Product = require("./models/product.model.js");
const productRoute = require ("./routes/product.route.js");
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// routes
app.use("/api/products", productRoute);


app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});

app.get('/api/products', async (req, res) => {

    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});




app.get('/', (req, res) => {
    res.send("Hello from Node API Server Updated");

});

mongoose.connect("mongodb+srv://eluwachinonso21_db_user:1Of8YfIcKlc71DVk@cluster0.j6m0yqo.mongodb.net/Node-API")
.then(() => {
    console.log("Connected to database!");
})
.catch(() => {
    console.log("Connection failed!")
});

