const Order = require("../models/Order");

// Create Order
const createOrder = async (req, res) => {
    try {

        const order = await Order.create(req.body);

        res.status(201).json({
            message: "Order Created Successfully",
            order
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Orders
const getOrders = async (req, res) => {
    try {

        const orders = await Order.find()
            .populate("user")
            .populate("products.product");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createOrder,
    getOrders
};