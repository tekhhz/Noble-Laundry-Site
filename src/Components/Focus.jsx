import Wrapper from './Wrapper'

function Focus (props) {
    return(
        <div style={{border: "10px solid yellow"}}>
            <h1>Main text</h1>
            <Wrapper msg={props.msg} />
        </div>
    )
    
}
export default Focus