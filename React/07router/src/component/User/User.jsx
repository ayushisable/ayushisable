import React from 'react'
import { useParams } from 'react-router-dom'
function User(){
    const {userid} = useParams()
    return  (
        <>
        <div className='bg-slate-600 text-white text-3xl p-2'> user: {userid}</div>
        </>
       )
    
}
export default User 