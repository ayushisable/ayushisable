import React, { useEffect, useState } from "react";
import { data } from "react-router-dom";

function GitHub (){
    const [userData,setUserData] = useState([]);
    useEffect(()=>{
        fetch('https://api.github.com/users/hiteshchoudhary')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setUserData(data)
        });
    },[]);
    return (
        <div className="text-center m-4 bg-gray-600 text-white p-2 text-3xl"> Github follower:{userData.followers}
           <img src={userData.avatar_url}  alt="Git Piture" width={300} />
        </div>
    )
}
export default GitHub