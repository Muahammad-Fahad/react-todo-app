import React from 'react';


const Map=(props)=>{
    return(
        <>
        <dv class="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;