import React from 'react';
import { Link } from 'react-router-dom';

function Header() {

    return ( 
        <div 
        className="bg-green-400 h-15 rounded  border border-black
        flex flex-row gap-10 ">
             
         <ul>
            <li>
                <Link to="/"
                className='border-2'
                >Home</Link>
            </li>
            <li>
                <Link to="/about">About</Link>
            </li>
            <li>
                <Link to="/contact">Contact</Link>
            </li>
            </ul>       
         
             </div>
     );
}

export default Header;