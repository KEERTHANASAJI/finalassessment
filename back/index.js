//import
const express = require("express");
require("./connection");
var expModel = require("./model/expmodel");
var cors = require('cors');

//initialization
const app = express();

//mid
app.use(express.json());
app.use(cors());

// API to view all expenses
app.get('/view', async (req, res) => {
    try {
        var data = await expModel.find();
        res.send(data);
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error fetching expenses" });
    }
});

// API to add new expense
app.post('/add', async (req, res) => {
    try {
        const newExpense = await expModel(req.body).save();
        res.status(201).json(newExpense); // Return the actual expense object
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error adding expense" });
    }
});

// API to delete expense
app.delete('/delete/:id', async (req, res) => {
    try {
        await expModel.findByIdAndDelete(req.params.id);
        res.send({ message: "Expense deleted successfully!" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error deleting expense" });
    }
});

// API to update expense
app.put('/update/:id', async (req, res) => {
    try {
        await expModel.findByIdAndUpdate(req.params.id, req.body);
        res.send({ message: "Expense updated successfully!" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ message: "Error updating expense" });
    }
});

//port setting
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});