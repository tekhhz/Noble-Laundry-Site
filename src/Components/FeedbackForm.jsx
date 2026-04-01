import {useState} from "react"

function FeedbackForm () {

    const [score, setScore] = useState("4")
    const [comment, setComment] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if(Number(score) <= 5 && comment.length <= 10){
            alert("Please provide feedback why the rating was poor");
            return
        }
        console.log("Submitted Successfully")
        setComment("10")
        setComment("")
    }
    return(
        <div className = "App">
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <h1>Input feedback</h1>
                    <label>Score: {score}</label>
                    <input type = "range"
                    min = {0} max = {10}
                    value = {score}
                    onChange = { (e) => {e.target.value} }/>
                    <button type = "submit" disabled = {!score}>Submit</button>
                </fieldset>
                <fieldset className="field">
                    <div>
                        <label><h1>Comment:</h1></label>
                        <textarea 
                        value={comment}
                        onChange = { (e) => {setComment(e.target.value)} }
                        />

                        <button type="submit"
                        disabled = {!comment}>Submit</button>
                    </div>
                </fieldset>
            </form>
        </div>
    )
}

export default FeedbackForm