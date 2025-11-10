import { createContext, use, useContext } from "react";

export const TodoContext = createContext({
    todos:[{id:1, todo:"Sample Todo", completed:false }],
    addTodos:(todo)=>{},
    updatedTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    toggleTodo:(id)=>{},
});

export const UseContext =()=>{
    return useContext(TodoContext);
}

export const TodoProvider = TodoContext.Provider;
