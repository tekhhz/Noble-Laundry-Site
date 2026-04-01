import React from "react";

export default function ButtonFocus () {
    const formInputRef = React.useRef(null)
     
    const clickRf = () => {
        formInputRef.current.focus()
    }

    return (
        <div>
            <h1>Focus the input ref with Button</h1>
        <form>
            <input 
            type="text"
            ref = {formInputRef}
            />

            <button onClick = {clickRef}>Focus the input</button>
        </form>
        </div>
    )
}