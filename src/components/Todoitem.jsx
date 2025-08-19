import React from "react";

const Todo=(props)=>{
  return(
    <li className="todo-item">
      <span className="todo-list"> 
      {props.completed? <></>: <input type="checkbox"/>}
      <span className='eat'>{props.title}</span>
      </span>
      <p className="dot">...</p>
    </li>
  );
};

export default Todo;