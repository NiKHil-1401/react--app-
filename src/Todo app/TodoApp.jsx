import { useEffect, useState } from "react"
import { TodoProvider } from "./TodoContext";
import TodoFrom from "./TodoFrom";
import TodoItem from "./TodoItem";

const TodoApp = () => {
    const [todos, setTodos] = useState([]);

    const addTodos = (todo) => {
        setTodos((prev)=>[{id:Date.now(),...todo},...prev])
    }
    const updatedTodo = (id, todo) => {
        setTodos((prev)=>prev.map((ne)=>(ne.id===id ? todo : ne )))
    }
    const deleteTodo = (id)=>{
        setTodos((prev)=>prev.filter((data)=>data.id !==id ))
    }
    const toggleTodo = (id)=>{
        setTodos((prev)=> prev.map((toggle)=>toggle.id === id ? {...toggle,completed:!toggle.completed} : toggle))
    }

    useEffect(()=>{
        const localStore=JSON.parse(localStorage.getItem("todos"))

        if (localStore && localStore.length > 0 ){
            setTodos(localStore)
        }
    },[])

    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])
  return (
    <TodoProvider value={{todos,addTodos,updatedTodo,deleteTodo,toggleTodo}}>
      <div className="min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white bg-gray-800 bg-opacity-50 fade-in">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
          <div className="mb-4">
            <TodoFrom />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className='w-full'>
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default TodoApp