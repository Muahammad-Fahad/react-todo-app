import React, { useState } from 'react';


const App=()=>{
  const [input, setinput] = useState("");
  const [btn, setbtn]= useState([]);

  const inputEvent=(e)=>{
    setinput();
  }

  const btnEvent=()=>{

  }
  return(
    <>
    <div className="main_div">
  <div className="center_div">
    <h1>ToDo List</h1>

    <div className="input_div">
      <input type="text" placeholder="Add a item" onChange={inputEvent}/>
      <button onClick={btnEvent}>+</button>

      <ol>
        {/* <li>{input}</li> */}
        {btn.map((currentval)=>
        {
          return(
          currentval.input
        )})}

      </ol>
    </div>
  </div>
</div>

    </>
  );
}

export default App;