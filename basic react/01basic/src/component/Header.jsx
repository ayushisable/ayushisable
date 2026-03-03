import React from "react";
import Element from "./Element";
const Header =()=>{
    return(
       <>
        <div className="bg-black text-yellow-50 flex p-2 items-center justify-end gap-x-7  ">
           <Element/>
           <Element/>
           <Element/>
            <p1>services</p1>
            <p1>home</p1>
            <p1>About us</p1>
            <p1>Contact us</p1>
        </div>
       </>
    )
}

export default Header