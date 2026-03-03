import React from "react";
const Cards = (prop) =>{
    return(
        <>
         <div className=" bg-white p-2 m-1 w-44 h-70  text-center justify-center rounded">
          <img className="ml-5 h-32 w-32 rounded-full mb-3 " src={prop.phot} alt="" />
          <h1 className="text-2xl font-semibold mb-4">{prop.name} </h1>
          <h1>{prop.age}</h1>
          <h1 className="text-cyan-800">{prop.prof} </h1>
          <h1>{prop.city} </h1>
          <button className="bg-blue-600 text-cyan-100 px-2 rounded m-1 py-0.5">Add friend</button>
         </div>
        </>
    )
}
export default Cards