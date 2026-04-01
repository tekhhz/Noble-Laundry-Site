import { useState } from "react";

export default function OverviewForm ({onSubmit}) {
    const [score, setScore ] = useState("10")
    const [comment, setComment] = useState("")

    const isDisabled = Number(score) < 5 && comment.length <= 10

    const textAreaPlaceholder = isDisabled 
    ? "Please provide a comment explaining why the rating was poor. Minimum length is 10 characters"
    : "Optional feedback"

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit({score, comment})
    }

    //This is the final version of the feedback form

    return (
        <div className="Overview">
            <form >
                <fieldset>
                    <h2>Overview Form</h2>
                    <div className="Field">
                        <label>Score: {score}</label>
                        <input
                        value={score}
                        onChange={(e)=> {
                            setComment(e.target.value)
                        }}
                        type="range"
                        min="0"
                        max="10"
                        />
                    </div>
                    <div className="Comments">
                        <label>Comments:</label>
                        <textarea 
                        placeholder={textAreaPlaceholder}
                        name="comment"
                        value={comment}
                        onChange={(e) => {
                            setComment(e.target.value)
                        }}/>
                    </div>
                </fieldset>
                <button>Submit</button>
            </form>
        </div>
    )
}