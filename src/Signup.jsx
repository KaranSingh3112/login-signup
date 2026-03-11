import { useState } from "react"
import { Link } from "react-router-dom";

function Signup(props){
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    function handleSubmit(event){
        event.preventDefault();
        props.onSignup(email,password)
    }
    return(
        <div>
            <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-10 pt-6 pb-8 mb-4 max-w-sm mx-auto mt-10">
                <h2 className="text-xl font-bold mb-4 text-center">Sign Up</h2>
                <input type="email" placeholder="Enter your email" required onChange={(event)=>setEmail(event.target.value)} value={email} className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <input type="password" placeholder="Enter your password" required onChange={(event)=>setPassword(event.target.value)} value={password} className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">Submit</button>
                <Link to='/login' className="text-blue-500 font-medium hover:text-blue-700 hover:underline ml-1 text-center">Already have account?</Link>
            </form>
        </div>
    )
}
export default Signup