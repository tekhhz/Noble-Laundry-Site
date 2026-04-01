function Button (props) {
    return (
        <div style={{border: "20px solid green"}}>
            <h3>This is the button, {props.msg}</h3>
            <button onClick={ () => {
                alert(props.msg)
            }}>
                Click here
            </button>
        </div>
    )
}
export default Button
