const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
const routes = require("./routes/Routes")

//moddleware 
app.use(cors()); //enable cors functionality 
app.use(express.json()); //enable JSON to js Object and vice versa functionality
app.use(routes);


async function connectDB(){
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/productDB");
        console.log("Connected to mongoDB.")
    }catch(e){
        console.log(e);
    }
}
connectDB();


const port = 4000;
app.listen(port,()=>{
    console.log(`Server is running at Port : ${port}`)
})