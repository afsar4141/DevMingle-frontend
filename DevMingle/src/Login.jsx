import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addUser } from './utils/userSlice'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from './utils/constants'
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handlelogin = async () =>{
        
        try{
            const res = await axios.post(BASE_URL + "/login", 
                { email, password },
            {withCredentials: true});
            dispatch(addUser(res.data))
            return navigate("/");

        }catch(err){
            setError(err?.response?.data || "Something went wrong");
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
                    <p className="text-red-500">{error}</p>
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