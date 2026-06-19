const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    customerName : String,
    productName : String,
    quantity : Number
});

const Order = new mongoose.model("Order",orderSchema);

module.exports = Order;