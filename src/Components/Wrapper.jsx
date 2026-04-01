import Button from './Button'
 
function Wrapper (props) {
    return (
        <div style={{border: "10px solid blue"}}>
            <h2>This is the Wrapper Contents</h2>
            <Button msg={props.msg} />
        </div>
    )
}

export default Wrapper