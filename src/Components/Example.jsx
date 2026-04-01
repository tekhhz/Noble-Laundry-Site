const bool = false
const str1 = "Just"


function Example (props) {


    return (
        <div>
            <h1>The value of the toggle boolean is: {props.toggleBoolean.toString()}</h1>

            <p>The value of the math prop is :{props.math}</p>
            <p>The value of the string prop is:{props.str}</p>
        </div>
    )
 }

export default Example