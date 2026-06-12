import React from 'react';


const Map=(props)=>{

    const delete_items=()=>{
        console.log("clicked");
    }
    return(
        <>
        <dv className="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true" onClick={props.onchange}></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;