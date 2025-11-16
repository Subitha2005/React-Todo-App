import React from 'react'
import tick from '../assets/tick.png'
import delete_icon from '../assets/delete.png'
import not_tick from '../assets/not_tick.png'
const TodoItem = ({text,id,isComplete, deleteTodo, toggle }) => {
  return (
    <div className='flex items-center my-3 gap-2'>
        <div className='flex flex-1 items-center cursor-pointer'>
            <img onClick={() => toggle(id)} className='w-7' src={isComplete ? tick : not_tick} alt="Todo Tick Icon" />
            <p className={`text-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete ? 'line-through' : ''}`} >
                {text}
            </p>
        </div>
        <img onClick={() => deleteTodo(id)} src={delete_icon} alt="Delete Icon" className='w-3.5 cursor-pointer' />
    </div>
  )
}

export default TodoItem