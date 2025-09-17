import React, { useState } from 'react';
import { Button } from '@mui/material';

const Counter = () => {
  const [count, setCount] = useState(0); 

  const Increase = () => setCount(prev => prev + 1);
  const Decrease = () => setCount(prev => prev - 1);

  return (
    <div>
      <h1>Counter</h1>
      <h2>{count}</h2> 
      <Button variant='outlined' onClick={Decrease}>-</Button>
      <Button variant='outlined' onClick={Increase}>+</Button>
    </div>
  );
};

export default Counter;
