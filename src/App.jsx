import { useState } from "react";
import Login from "./Login"
import Signup from "./Signup"
import { Routes, Route } from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  function handleSignup(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || []
    const exists = users.find((user)=>{
      return user.email === email;
    });
    if (exists) {
      alert("User already exists!");
      return;
    }
    users.push({ email: email, password: password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful!");
  }
  
  function handleLogin(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || []
    const userExists = users.find((user)=>{
      return user.email === email && user.password === password;
    });
    if (userExists) {
      setIsLoggedIn(true);
      alert('Successfully Logged in...')
    } else {
      alert("Incorrect Email or password")
    }
  }

  if (isLoggedIn) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold">Welcome! You are logged in</h1>
      </div>
    )
  }


  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div>
        <Routes>
          <Route path="/" element={<Signup onSignup={handleSignup}/>} />
          <Route path="/login" element={<Login onLogin={handleLogin}/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App