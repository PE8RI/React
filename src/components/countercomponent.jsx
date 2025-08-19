import React, { useState } from 'react';

const CounterComponent = () => {
  const [count, updateCount] = useState(0);
 

  const increment = () => {
    updateCount(count + 1);
  };

  return (
    <div>
      { <p>{count}</p> }
      <p>Number is {count%2===0 ?'even':'odd'}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={()=> updateCount(count-1)}>Decrement</button>
    </div>
  );
};

export default CounterComponent;
