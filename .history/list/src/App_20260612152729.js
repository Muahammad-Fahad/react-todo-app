import React, { useState } from 'react';
import Todoitem from './Map';

const App=()=>{
  const [input, setinput] = useState("");
  const [btn, setbtn]= useState([]);

  const inputEvent=(e)=>{
    setinput(e.target.value);
  }

  const btnEvent=()=>{
    setbtn((object)=>{
      return[...object,input];
    });
    setinput("");

  };
  
  const delete_items=(id)=>{
        console.log("Deleted");

        setinput((object)=>{
          return object.fliter((arrElement,index)=>{
            return index!== id;
          })
        })

    }
  return(
    <>
    <div className="main_div">
  <div className="center_div">
    <h1>ToDo List</h1>

    <div className="input_div">
      <input type="text" placeholder="Add a item" onChange={inputEvent} value={input}/>
      <button onClick={btnEvent}>+</button>

      <ol>
        {btn.map((value, index)=>{
          return(
          <Todoitem
            key={index}
            text={value}
            id={index}
            onchange={delete_items}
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