import React from 'react';


const Map=(props)=>{
    return(
        <>
        <dv classname="todo_style">
        <i className='fa fa-times' aria-hidden="true"></i>

        </dv>
            <li>{props.text}</li>
        </>


    );
}
export default Map;