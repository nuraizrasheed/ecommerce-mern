
import './Popular.css';
import React, {useState, useEffect} from 'react'
//import data_product from '../Assets/data';
import Item from '../Item/Item';

const Popular = () => {
    const [PopularProducts,setPopularProducts]=useState([]);



useEffect(() => {
  const fetchPopularInWomen = async () => {
    try {
      const response = await fetch("http://localhost:4000/popularinwomen");
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setPopularProducts(data);
    } catch (error) {
      console.log("Error fetching popular products in women:", error);
    }
  };

  fetchPopularInWomen();
}, []);
  return (
    <div className="popular">
        <h1>Popular in Women</h1>
        <hr />
        <div className="popular-item">
            {
                PopularProducts.map((item,i)=>{
                    return<Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>





                })
            }


        </div>

      
    </div>
  )
}

export default Popular
