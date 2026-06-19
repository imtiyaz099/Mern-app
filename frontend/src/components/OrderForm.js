import React, { useState, useEffect } from "react";
import axios from "axios";

function OrderForm() {
  const [products, setProduct] = useState([]);
    //Create State variables to store user FORM data
    const [customerName,setCustomerName] = useState("");
    const [productName,setProductName] = useState("");
    const [quantity,setQuantity] = useState("");


  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("http://localhost:4000/products");
        console.log(response.data);
        setProduct(response.data);
      } catch (e) {
        alert("Error fetching products: " + e.message);
      }
    }

    fetchProducts(); // call the async function
  }, []);

  async function handleSubmit(){
    try{
        await axios.post("http://localhost:4000/orders",{
            customerName,
            productName,
            quantity
        })
        alert("order placed successfully");
    }
    catch(e){
        console.log(e);
    }
  }

  return (
    <div>
      Customer Name : <input type="text" value={customerName} onChange={(e)=>setCustomerName(e.target.value)} /> <br /> <br />
      Select Product :
      <select value={productName} onChange={(e)=>setProductName(e.target.value)}>
        <option>Select Product</option>
        {products.map((product) => (
          <option key={product._id}>{product.name}</option>
        ))}
      </select>
      <br /> <br />
      Quantity : <input type="text" value={quantity} onChange={(e)=>setQuantity(e.target.value)}/> <br /> <br />
      <button onClick={handleSubmit}>Place Order</button>
    </div>
  );
}

export default OrderForm;
