import React from 'react';
import { Outlet } from 'react-router-dom';
function About() {
    return ( 
        <>
        <div> About </div> 
        <div>
            {/* <ul>
                <li>
                    <Link to='course' >Course</Link>
                </li>
                <li>
                    <Link to='offer' >Offer</Link>
                </li>
            </ul> */}
            <Outlet/>
        </div>
        </>
     );
}

export default About;