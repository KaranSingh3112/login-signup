import { useState } from "react"
import { Link } from "react-router-dom";

function Login(props){
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    function handleSubmit(event){
        event.preventDefault();
        props.onLogin(email, password)
    }

    return(
        <div>
            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-sm mx-auto mt-6">
                <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
                <input type="email" placeholder="Enter Your email" required onChange={(event)=>setEmail(event.target.value)} className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"/>
                <input type="password" placeholder="Enter password" required onChange={(event)=>setPassword(event.target.value)} className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"/>
                <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">Login</button>
                <Link to="/" className="text-blue-500 font-medium hover:text-blue-700 hover:underline ml-1">Create account</Link>
            </form>
        </div>
    )   
}
export default Login