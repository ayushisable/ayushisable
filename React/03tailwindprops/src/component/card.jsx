import React from 'react';

function Card({username,color}){
    console.log(username);
    return(
        <div className=" w-72 flex flex-col rounded-xl glass  min-h-72 mt-3 ">
          <div>
            <img
              src="https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg"
              alt="test"
              width="300"
              height="300"
              className="rounded-t-xl w-full"
            />
          </div>
          <div className="flex flex-col py-3 px-3 pb-7 -mt-4 bg-black rounded-b-xl ">
            <div className="flex justify-between">
              <h1 className="font-RubikBold ">Bored ape nft </h1>
              <h1 className="font-bold font-RubikBold">{username}</h1>
            </div>
            <div className="flex  justify-between font-mono">
              <p>{color}</p>
              <p>0.01</p>
            </div>
          </div>
        </div>
    )
}
export default Card