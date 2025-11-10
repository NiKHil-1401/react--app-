import React, { useContext, useState } from 'react'
import { UseContext } from './TodoContext'

const TodoFrom = () => {
    const [todo,setTodo]=useState("")
    const  {addTodos} = UseContext()
    
    const add =(a)=>{
        a.preventDefault()
        if (!todo) return 
            addTodos({todo,completed:false})
            setTodo("")
    }
  return (
    <form onSubmit={add} className="flex">
      <input
        type="text"
        placeholder="Write Todo..."
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5 text-white"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button type="submit" className="rounded-r-lg px-3 py-1 bg-green-600 text-white shrink-0 hover:bg-green-700">
        Add
      </button>
    </form>
  );
}

export default TodoFrom