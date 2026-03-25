import React, {useState} from 'react'

import './AddProduct.css';
import upload_area from '../../assets/upload_area.svg'

const AddProduct = () => {
    const [image,setImage] = useState(false);
    const [productDetails,setProductDetails]= useState({
        name:"",
        image:"",
        category:"women",
        new_price:"",
        old_price:""
    })
    const imageHandler = (e) =>{
    const file = e.target.files[0];
    if(file){
        setImage(file);
    }
}

    const changeHandler = (e) =>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }

    const Add_Product = async () => {
  if (!image) return alert("Please select an image");

  try {
    // Upload image
    const formData = new FormData();
    formData.append("product", image);
    const uploadResp = await fetch("http://localhost:4000/upload", { method: "POST", body: formData });
    const uploadData = await uploadResp.json();

    if (!uploadData.success || !uploadData.image_url) {
      return alert("Image upload failed");
    }

    // Add product
    const productData = {
      name: productDetails.name,
      image: uploadData.image_url,
      category: productDetails.category,
      new_price: productDetails.new_price,
      old_price: productDetails.old_price,
    };

    const addResp = await fetch("http://localhost:4000/addproduct", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });

    const addData = await addResp.json();
    if (addResp.ok && addData.success) {
      alert("Product added successfully!");
      setProductDetails({ name: "", image: "", category: "women", new_price: "", old_price: "" });
      setImage(false);
    } else {
      alert("Failed to add product: " + addData.message);
    }
  } catch (err) {
    console.log(err);
    alert("Error adding product");
  }
};
    



  return (
    <div className='add-product'>
        <div className="addproduct-itemfield">
            <p>Product Title</p>
            <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Type here' />
        </div>
        <div className="addproduct-price">
            <div className="addproduct-itemfield">
                <p>Price</p>
                <input value={productDetails.old_price} onChange={changeHandler} type="text" name='old_price' placeholder='Type here' />
            </div>
            <div className="addproduct-itemfield">
                <p>Offer Price</p>
                <input value={productDetails.new_price} onChange={changeHandler} type="text" name='new_price' placeholder='Type here' />
            </div>
        </div>
        <div className="addproduct-itemfield">
                <p>Product Category</p>
                <select value={productDetails.category} onChange={changeHandler} name="category" className='add-product-selector' >
                    <option  value="women">Women</option>
                    <option value="kid">Kid</option>
                    <option value="men">Men</option>
                </select>
            </div>
            <div className="addproduct-itemfield">
                <label htmlFor="file-input">
                    <img 
                    src={image ? URL.createObjectURL(image) : upload_area} 
                    className='addproduct-thumnail-img' 
                    alt="product preview"
                    />
                </label>
              <input 
  onChange={imageHandler} 
  type="file" 
  name="image" 
  id="file-input" 
  accept="image/*"
  hidden 
/>

            </div>
            <button onClick={()=>{Add_Product()}} className="addproduct-btn">ADD</button>
      
    </div>
  )
}

export default AddProduct
