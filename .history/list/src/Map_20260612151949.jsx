import React from 'react';


const Map=(props)=>{
    return(
        <>
        <dv className="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true" 
            onClick={()=>
            {props.onchange(props.id)
            }}></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;