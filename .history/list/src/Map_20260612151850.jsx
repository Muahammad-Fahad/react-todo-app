import React from 'react';


const Map=(props)=>{
    return(
        <>
        <dv className="todo_style">
        <i className="fa-solid fa-xmark" aria-hidden="true" onClick={()=>{props.onchan}}></i>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;