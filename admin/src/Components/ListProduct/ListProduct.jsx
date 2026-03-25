import React from 'react'
import './ListProduct.css'
import { useState } from 'react'
import { useEffect } from 'react';
import cross_icon from '../../assets/cross_icon.png';

const ListProduct = () => {
  const [allproducts,setAllProducts] =useState([]);

const fetchInfo = async () => {
  try {
    const res = await fetch('http://localhost:4000/allproducts');
    const data = await res.json();
    setAllProducts(data.products);
  } catch (error) {
    console.log("Error fetching products:", error);
  }
};

  useEffect(()=>{
    fetchInfo();
  },[])

  const remove_Product = async (id) => {
  // optional confirmation alert
  if (!window.confirm("Are you sure you want to delete this product?")) return;

  try {
    const res = await fetch(`http://localhost:4000/removeproduct/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      console.log("Failed to delete product, status:", res.status);
      alert("Failed to delete product!");
      return;
    }

    const data = await res.json();

    if (data.success) {
      setAllProducts(allproducts.filter(product => product._id !== id));
      alert("Product deleted successfully!");
    } else {
      alert("Failed to delete product!");
    }
  } catch (error) {
    console.log("Error deleting product:", error);
    alert("Error deleting product!");
  }
};
  
















  return (
    <div className='list-product'>
      <h1>All Products List</h1>
      <div className="listproduct-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>OldPrice</p>
        <p>NewPrice</p>
        <p>Category</p>
        <p>Remove</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allproducts.map((product,index)=>{
          return <> <div key={index} className="listproduct-format-main listproduct-format">
            <img src={product.image} alt="" className="listproduct-product-icon" />
            <p>{product.name}</p>
            <p>${product.old_price}</p>
            <p>${product.new_price}</p>
            <p>{product.category}</p>
         <img 
  onClick={() => remove_Product(product._id)}
  style={{ cursor: 'pointer' }}
  src={cross_icon}
  alt=""
  className="listproduct-remove-icon"
/>

          </div>
          <hr />
          </>
        })}
      </div>

      
    </div>
  )
}

export default ListProduct
