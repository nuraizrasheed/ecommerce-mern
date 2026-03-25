const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer =require("multer");
const path =require("path");
const cors = require("cors");




app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
mongoose.connect("mongodb+srv://nuraizrasheed99_db_user:nuraizrasheed99@cluster0.0aljdnq.mongodb.net/e-commerce")





app.get("/",(req,res)=>{
res.send("Express App is Running")

})

const storage = multer.diskStorage({
  destination: './upload/images',
  filename: (req, file, cb) => {
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({storage:storage})
app.use('/images',express.static('upload/images'))
app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })



})
// Product Schema
const Product = mongoose.model("Product", {
  id: {
    type: Number,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  new_price: {
    type: Number,
    required: true
  },
  old_price: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  available: {
    type: Boolean,
    default: true
  }
});
app.post("/addproduct", async (req, res) => {
  try {
    const products = await Product.find({});
    let id = products.length ? products[products.length - 1].id + 1 : 1;

    // Validate required fields
    const { name, image, category, new_price, old_price } = req.body;
    if (!name || !image || !category || !new_price || !old_price) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const product = new Product({
      id,
      name,
      image,
      category,
      new_price,
      old_price,
    });

    await product.save();
    console.log("Product saved:", product);

    res.json({ success: true, product });
  } catch (err) {
    console.log("Error in /addproduct:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.post("/removeproduct", async (req,res)=>{

    await Product.findOneAndDelete({id:req.body.id});

    console.log("Product Removed");

    res.json({
        success:true,
        name:req.body.name
    });

});

app.delete("/removeproduct/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await Product.findByIdAndDelete(id);
    console.log("Product Removed");
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.get("/allproducts", async (req, res) => {
    try {
        let products = await Product.find({});
        console.log("All Products Fetched");

        res.json({
            success: true,
            products: products
        });
    } catch (error) {
        res.json({
            success: false,
            message: "Error fetching products"
        });
    }
});


// Scheme for User
const Users = mongoose.model('Users',{
    name:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
    },
    password:{
        type:String,
       
    },
    cartData:{
        type:Object,
       
    },
    date:{
        type:Date,
        default:Date.now,
        
    }

})

// signup endpoint
app.post('/signup',async (req,res)=>{
    let check = await Users.findOne({email:req.body.email});
    if (check){
        return res.status(400).json({success:false,errors:"Existing user found with same email"})
    }
    let cart={};
    for (let i = 0; i < 300; i++) {
        cart[i]=0;
    }
    const user = new Users({
        name:req.body.username,
        email:req.body.email,
        password:req.body.password,
        cartData:cart,
    })
    await user.save();
     const data = {
        user:{
            id:user.id
        }
     }
     const token = jwt.sign(data,'secret_ecom');
     res.json({success:true,token})

    

} )
// login api

app.post('/login', async (req, res) => {
    let user = await Users.findOne({ email: req.body.email });

    if (!user) {
        return res.status(400).json({ success: false, errors: "User not found" });
    }

    if (user.password !== req.body.password) {
        return res.status(400).json({ success: false, errors: "Wrong password" });
    }

    const data = {
        user: {
            id: user.id
        }
    }

    const token = jwt.sign(data, 'secret_ecom');

    res.json({ success: true, token });
});
app.get('/newcollections',async (req,res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("New Collection Fetched")
    res.send(newcollection);
})

app.get('/popularinwomen',async (req,res)=>{
    let products = await Product.find({category:"women"});
    let popular_in_women  = products.slice(0,4);
    console.log("Popular in Women  Fetched")
    res.send(popular_in_women);
})

const fetchUser= async (req,res,next)=>{
    const token = req.header('auth-token');
    if(!token){
        res.status(401).send({errors:"Please authenticate using valid token"})
    }
    else{
        try {
            const data =jwt.verify(token,'secret_ecom');
            req.user = data.user;
            next();

            
        } catch (error) {
            res.status(401).send({errors:"Please authenticate using valid token"})
            
        }
    }

}


app.post('/addtocart',fetchUser,async (req,res)=>{
    console.log("Added",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    userData.cartData[req.body.itemId] +=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
   res.send("Added");


})

app.post('/removefromcart',fetchUser,async (req,res)=>{
    console.log("removed",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    if(userData.cartData[req.body.itemId]>0)
    userData.cartData[req.body.itemId] -=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
    res.send("Removed");


})
app.post('/getcart',fetchUser,async (req,res)=>{
    console.log("GetCarT");
    let userData= await Users.findOne({_id:req.user.id});
    res.json(userData.cartData);
})






app.listen(port,(error)=>{
    if(!error){
        console.log("Server Running on port "+port)
    }
    else{
        console.log("Error : "+error)
    }
})
