import React, { useState } from 'react';
import Todoitem from './Map';

const App=()=>{
  const [input, setinput] = useState("");
  const [btn, setbtn]= useState([]);

  const inputEvent=(e)=>{
    setinput(e.target.value);
    setinput('');
  }

  const btnEvent=()=>{
    setbtn((object)=>{
      return[...object,input];
      

    });

  };
  return(
    <>
    <div className="main_div">
  <div className="center_div">
    <h1>ToDo List</h1>

    <div className="input_div">
      <input type="text" placeholder="Add a item" onChange={inputEvent} value={input}/>
      <button onClick={btnEvent}>+</button>

      <ol>
        {btn.map((kuchb)=>{
          return(
          <Todoitem
            text={kuchb}
          />
        );})}
      </ol>
    </div>
  </div>
</div>

    </>
  );
}

export default App;