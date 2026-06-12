import React from 'react';


const Map=(props)=>{

    const =()=>{
        console.log("clicked");
    }
    return(
        <>
        <dv className="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true" onClick={}></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;