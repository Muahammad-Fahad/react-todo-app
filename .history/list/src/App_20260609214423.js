import React, { useState } from 'react';
const App=()=>{
  return(
    const [input, setinput]=useState();
    <>
    <div className="main_div">
  <div className="center_div">
    <h1>ToDo List</h1>

    <div className="input_div">
      <input type="text" placeholder="Add a item" onChange={inputEvent}/>
      <button>+</button>

      <ol>
        <li>mango</li>
      </ol>
    </div>
  </div>
</div>

    </>
  );
}

export default App;