const express = require("express")

//router = mini express app
const router = express.Router();

//import both the MOdels - To perform Crud operation

const Product = require("../models/Product")
const Order = require("../models/Order")

router.get("/",(req,res)=>{
    res.send("Server is running")
})

// GET method
router.get("/products", async (req, res) => {
        const products = await Product.find();
        res.json(products);
});


//Route 3 - POST method
router.post("/orders",async (req,res)=>{
        const order = new Order(req.body);
        await order.save();//save to db
        res.json("Order saved successfully");
});



module.exports = router;