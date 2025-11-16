import React,{useRef,useState,useEffect} from 'react'
import todo_icon from '../assets/todo_icon.png'
import TodoItem from './TodoItem'
const Todo = () => {
  
  const [todolist, setTodolist] = useState(localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : []);
  const inputref = useRef();
  const add=() => {
    // Add todo item
    const inputText = inputref.current.value.trim();
    const newTodo={
      id: Date.now(),
      text: inputText,
      isComplete: false
    }
    if (inputText !== "") {
     setTodolist((prev)=> [...prev, newTodo]);
     inputref.current.value = "";
    }
    else {
      alert("Please enter a task");
      return null;
    }
    
  }

  const deleteTodo = (id) => {
    // Delete todo item
    const updatedTodos = todolist.filter((item) => item.id !== id);
    setTodolist(updatedTodos);
  }
  
  const toggle = (id) => {
    // Toggle todo item completion
    const updatedTodos = todolist.map((item) => {
      if (item.id === id) {
        return { ...item, isComplete: !item.isComplete };
      }
      return item;
    });
    setTodolist(updatedTodos);
  }
  useEffect (() => {
      localStorage.setItem("todos", JSON.stringify(todolist)); 
  }, [todolist]);  
  return (
        <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl'>
      
    {/* ----------title---------- */}
    <div className='flex items-center mt-7 gap-2'>
      <img className="w-8" src={todo_icon} alt="Todo Icon" />
      <h1 className='text-3xl font-semibold '>Todo List</h1>

    </div>

    {/* ----------------input box--------------*/}
    <div className='flex items-center my-7 bg-gray-200 rounded-full'>
      <input ref={inputref} className='bg-transparent border-0 outline-0 flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600' type="text" placeholder='Add your task'  />
      <button onClick={add} className='border-none rounded-full bg-orange-600 w-32 h-14 text-white text-lg font-medium cursor-pointer'>Add +</button>
    </div>


    {/*--------- Todo List ------------*/}
    <div>
      {todolist.map((item,index) => {
       return <TodoItem key={item.id} text={item.text} id={item.id} isComplete={item.isComplete} deleteTodo={deleteTodo} toggle={toggle} />;
      })}
    
    </div>
    </div>
  )
}

export default Todo