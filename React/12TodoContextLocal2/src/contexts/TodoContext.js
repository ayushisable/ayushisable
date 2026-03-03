import { createContext,useContext } from "react";

export const TodoCotext = createContext({ 
    todos :[
        {
            id:1,
            todo:"Todo msg",
            completed: false,
        }
    ],
    addTodo: (todo) =>{},
    updatedTodo : (id,todo) =>{},
    deletedTodo : (id) =>{},
    toggleCompelete : (id) =>{}


})
export const useTodo =() =>{
    return useContext(TodoCotext)
}
export const TodoProvider = TodoCotext.Provider