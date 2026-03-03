import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    
    return (
        <>
        <div className="bg-green-500 h-10 flex items-center justify-between">
            <h1>Kesanba</h1>
            <div className="flex justify-evenly  gap-10 px-5 underline">
            

            {/* // when we use anchor tag
            //then webpage load in every Click
            // to anothor tag so we use link
            <a href="/Home">Home</a>
            <a href="/Product">Product</a>
            <a href="/Contact">Contact Us</a>
            <a href="/about">About</a> */}
            <Link to='/Home'>Home</Link>
            <Link to='/Product'>Product</Link>
            <Link to='/Contact'>Contact Us</Link>
            <Link to='/About'>About Us</Link>
            </div>
        </div>
            </>
    );
};

export default Header;
