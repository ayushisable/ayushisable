// import './App.css'
// // import UserContextProvider from "./context/UserContextProvider"
// import Login from './Components/Login'
// import Profile from './Components/Profile'
//  import UserContextProvider from './context/UserContextProvider'
// function App() {
  

//   return (
// <UserContextProvider>
//        <h2 > hii  kese ho </h2>
//        <h2>kha ho</h2>
//     <Login/>
//     <Profile/>
    
//     </UserContextProvider>
//   )
// }

// export default App

import './App.css'
import React from "react";
import UserContextProvider from'./context/UserContextProvider'
import Login from "./Components/Login";
import Profile from "./Components/Profile";

function App (){

  return(
    <UserContextProvider>
      <div className="bg-brown-800">
      <h1 className="bg-pink-400">hii</h1>
      <Login/>
      <Profile/>
      </div>
    </UserContextProvider>
  )
}
export default App

