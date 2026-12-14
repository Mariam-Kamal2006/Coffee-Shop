const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Coffee Menu
const menu = [
    { id: 1, name: "Espresso", price: 50, category: "Coffee" },
    { id: 2, name: "Cappuccino", price: 70, category: "Coffee" },
    { id: 3, name: "Latte", price: 75, category: "Coffee" },
    { id: 4, name: "Iced Coffee", price: 65, category: "Cold Drinks" },
    { id: 5, name: "Chocolate Cake", price: 80, category: "Desserts" }
];

let orders = [];

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Brew & Bliss Coffee Shop Backend!');
});

// Get all menu items
app.get('/api/menu', (req, res) => {
    res.json(menu);
});

// Get one product
app.get('/api/menu/:id', (req, res) => {
    const product = menu.find(
        item => item.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// Create new order
app.post('/api/orders', (req, res) => {
    const { customerName, items } = req.body;

    if (!customerName || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            message: "Invalid order data"
        });
    }

    let total = 0;

    for (const item of items) {
        const product = menu.find(p => p.id === Number(item.id));

        if (!product || !Number.isInteger(item.quantity) || item.quantity <= 0) {
            return res.status(400).json({
                message: "Invalid product or quantity"
            });
        }

        total += product.price * item.quantity;
    }

    const order = {
        id: orders.length + 1,
        customerName,
        items,
        total,
        status: "Pending"
    };

    orders.push(order);

    res.status(201).json({
        message: "Order placed successfully!",
        order
    });
});

// Get all orders
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Start Server
app.listen(5000, '0.0.0.0', () => {
    console.log('Brew & Bliss server running on port ${PORT}');
});