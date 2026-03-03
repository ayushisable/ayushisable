import React, { useState } from 'react';
function Login({handleLogin}) {
    const [email , setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)

        setEmail("");
        setPassword("");
    }
    return ( 
        <>
        <div className='flex   p-10 m-2   w-screen item-center justify-center'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl'>
                <form 
                onSubmit={(e)=>{
                    submitHandler(e)
                    
                }}
                className='flex flex-col item-center justify-center'
                >
                    <input 
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value)
                    }}
                    required
                    className='outline-none  m-2 bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400'
                    type="email" placeholder='Enter your email' />
                    <input 
                    required
                    className='outline-none m-2 bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400'
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value)
                    }}
                    type ="password" placeholder='Enter password'/>
                    <button
                    className='mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg- py-2 px-8 w-full rounded-full placeholder:text-white  '
                    >Log in</button>
                    </form> 
                </div>
            </div>
        </>
     );
}

export default Login;