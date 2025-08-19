import React from "react";
import Header from "./components/Header";
import Todo from "./components/Todoitem";
import Button from "./components/button";
import CounterComponent from "./components/countercomponent";
import "./style.css";
const App=()=>{
  return (
    <div className="Todo-container">
      <CounterComponent/>
      <Header title='Todoie App'/>
      <Todo title='eat'/>
      <Todo title='sleep'/>
      <Todo title='code' />
      <Todo title='play'/>
      <Todo title='study'/>
      <Button/>
    </div>

  )
  ;
  
};

export default App;

