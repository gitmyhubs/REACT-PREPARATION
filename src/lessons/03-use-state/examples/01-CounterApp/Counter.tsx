import { useState } from 'react';
import './Counter.css';

export default function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className='counter-container'>
      <div className='counter-card'>
        <h1 className='counter-title'>Counter App</h1>

        <h2 className='counter-number'>{count}</h2>

        <div className='counter-buttons'>
          <button className='counter-btn increment-btn' onClick={increment}>
            +
          </button>

          <button className='counter-btn decrement-btn' onClick={decrement}>
            -
          </button>

          <button className='counter-btn reset-btn' onClick={reset}>
            Reset Counter
          </button>
        </div>
      </div>
    </div>
  );
}
