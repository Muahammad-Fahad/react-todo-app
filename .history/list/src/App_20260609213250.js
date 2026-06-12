import React from 'react';
const App=()=>{
  return(
    <>
    <div className="main_div">
  <div className="center_div">
    <h1>ToDo List</h1>

    <div className="input_div">
      <input
        type="text"
        placeholder="Enter Your Email"
      />
      <button>+</button>
    </div>
  </div>
</div>

    </>
  );
}

export default App;