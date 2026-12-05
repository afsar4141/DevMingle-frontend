import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handlelogin = async () =>{
        try{
            const res = await axios.post('http://localhost:7777/login', 
                { email, password },
            {withCredentials: true});

        }catch(error){
            console.log(error)
        }
        
    }

    return (
        <div className="flex justify-center items-center my-9 ">
            <div className="card card-border bg-base-200 w-96">
                <div className="card-body">
                    <h2 className="card-title justify-center text-xl">Login</h2>
                    <div>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-xl">Email</legend>
                            <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            className="input" 
                            placeholder="Type your email" />
                            <legend className="fieldset-legend text-xl">Password</legend>
                            <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            className="input" 
                            placeholder="Type your password" />
                        </fieldset>
                    </div>
                    <div className="card-actions justify-center">
                        <button className="btn btn-primary" onClick={handlelogin}>
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login