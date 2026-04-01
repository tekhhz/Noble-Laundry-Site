import React, { useEffect } from "react";


export default function UpdateToggle () {
    const [toggle, setToggle] = React.useState(false)

    const clickHandler = () => {
        setToggle(!toggle)
    }

    useEffect( () => {
        document.title = toggle ? "Welcome to little lemon" : "Using the Use Effect hook"
    }, [toggle] )

    return
    <div>
       <h1>Using the Use Effect hook</h1> 
        <button onClick = {clickHandler}> 
            Toggle message
        </button>
        {toggle && <h2>Welcome to Little lemon</h2>}
    </div>
}