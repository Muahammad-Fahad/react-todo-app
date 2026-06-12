import React from 'react';


const Map=(props)=>{
    return(
        <>
        <dv classname="todo_style">
        <i className='fa fa-times' aria-hidden="true"/>
        <li>{props.text}</li>
        </dv>
        </>


    );
}
export default Map;