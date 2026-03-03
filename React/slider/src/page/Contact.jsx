import React from 'react';
import About from './Abot';
import { useNavigate } from 'react-router-dom';
function Contact() {
    const navigat = useNavigate();
    function handleClick(){
       
        navigat('/about');
    }
    return ( 
        <>
        <div>Contact no</div>
        <button onClick={handleClick}> click here to move </button>
        </>

        
     );
}

export default Contact;