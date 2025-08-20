import React from 'react';
import { useState } from 'react';
function App() {
  
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    setCount(count - 1);
  }



  return (
    <div className='bg-[#c7abab] h-[50%] w-[50%] flex flex-col items-center justify-center m-auto mt-[15%]  rounded-2xl p-10 shadow-lg'>
      
      <h1 className='text-2xl font-extrabold underline' >This is Counter App</h1>
      <p className='bg-blue-100 rounded-xl p-2 m-4' >{count}</p>
      <div className='flex gap-6 justify-evenly items-center'>
        <button onClick={increment} className='bg-blue-500 hover:bg-blue-700 p-2 rounded-xl ' >Increment</button>
        <button onClick={decrement} className='bg-blue-500 hover:bg-blue-700 p-2 rounded-xl ' >Decrement</button>
      </div>
    </div>

  )
}

export default App
