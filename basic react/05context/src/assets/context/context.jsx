import React, { createContext } from 'react';
 
export const DataContext = createContext()

const context = ({children})=>{
    const userData ={
        username:"sable",
        age:69,
        city:"Bhopal"
    }
    return(
        <>
        <DataContext.Provider value={userData}>
            {children}
        </DataContext.Provider>
        </>
    )
}
export default context