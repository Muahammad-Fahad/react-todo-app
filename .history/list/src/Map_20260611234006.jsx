import React from 'react';


const Map=(props)=>{

    const cross_button=()=>{
        console.log("clicked");
    }
    return(
        <>
        <dv className="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true" onClick={cross_button}></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;