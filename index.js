const express = require("express");
const connectDB = require("./db");
require("dotenv").config();

const Product = require("./models/product");

const app = express();
const PORT = 5000;

// Connect to Database
connectDB();

// Middleware
app.use(express.json());

// Sample product data
let products = [
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
    { id: 3, name: 'Product 3', price: 300 },
];

// Routes

// Root Route
app.get('/', (req, res) => {
    res.send('Welcome to my backend server!');
});

// About Page
app.get('/about', (req, res) => {
    res.send('This is my about page');
});

// Route Parameters
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send('User ID is: ' + userId);
});

// Query Parameters
app.get('/search', (req, res) => {
    const query = req.query.q;
    res.send('You searched for: ' + query);
});

// JSON Response
app.get('/products', (req, res) => {
    res.json(products);
});

// POST Request to add a new product
app.post('/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }

    const newProduct = {
        id: products.length + 1,
        name,
        price,
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added",
        product: newProduct,
    });
});

app.post('/save-product', async (req, res) => {
    try {
        const product = new Product(req.body)
        await product.save();
        res.json(product);
    } catch (error) {
        res.status(500).json({error: error.message})
    }
})







// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
