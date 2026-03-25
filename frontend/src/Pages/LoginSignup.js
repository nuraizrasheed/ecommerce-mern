import React,{ useState } from 'react'
import './CSS/LoginSignup.css'



const LoginSignup = () => {
  const [state,setState] = useState("Login");
  const [formData,setFormData] = useState({
    username:"",
    password:"",
    email:"",
 })
 const changeHandler =(e)=>{
  setFormData({...formData,[e.target.name]:e.target.value})


 }
  const login = async () => {

  // ✅ Validation
  if(!formData.email || !formData.password){
    alert("Please enter email and password");
    return;
  }

  console.log("Login worked", formData);

  try {
    const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    const responseData = await response.json();

    if (responseData.success) {
      alert("Login Successful");
      localStorage.setItem("auth-token", responseData.token);
      window.location.replace("/");
    } else {
      alert(responseData.errors);
    }
  } catch (error) {
    console.log("Login error:", error);
  }
};


  const signup = async () => {

  // ✅ Validation
  if(!formData.username || !formData.email || !formData.password){
    alert("Please fill all fields");
    return;
  }

  console.log("Signup worked", formData);

  try {
    const response = await fetch("http://localhost:4000/signup", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      }),
    });

    const responseData = await response.json();

    if (responseData.success) {
      alert("Signup Successful");
      localStorage.setItem("auth-token", responseData.token);
      window.location.replace("/");
    } else {
      alert(responseData.errors);
    }
  } catch (error) {
    console.log("Signup error:", error);
  }
};
  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">{state==="Sign Up"?
          <input name='username' value={formData.username} onChange={changeHandler} type="text" placeholder='Your Name' />:<></>}
          <input name='email' value={formData.email} onChange={changeHandler}   type="email" placeholder='Your email' />
          <input name='password' value={formData.password} onChange={changeHandler}   type="password" placeholder='Password' />
          <button onClick={()=>{state==="Login"?login():signup()}}>Continue</button>
          {
            state==="Sign Up"? <p className="loginsignup-login">Already have an account? <span onClick={()=>{setState("Login")}}>Login here</span></p>:<p className="loginsignup-login">Create an account? <span onClick={()=>{setState("Sign Up")}}>Click here</span></p>
          }
        </div>
        
        
        
        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
      
    </div>
  )
}

export default LoginSignup
