import React from "react";

export default function GoalForm (props) {
    const [ formData, setFormData] = React.useState( {Goal:"", By:""} )


const HandleChange = (e) => {
     setFormData( {...formData, [e.target.name]: e.target.value} )
}

const submitHandler = (e) => {
    e.preventDefault()
    props.onAdd(formData)
    setFormData( {Goal: "", By: ""} )
}

return (
    <>
      <h1>Little lemon form data</h1>
      <form>
        <input type ="text" name ="Goal" placeholder ="goal" value = {formData.Goal} onChange = {submitHandler} />
        <input type="text" name="By" placeholder="by..."  value={formData.By} onChange={submitHandler} />
        <button disabled={!formData} >Submit goal</button>
      </form>
    </>
)
}

export const ListOfGoals = (props) => {
    return(
        <ul>
            {props.allGoals.map( (g) => (
                <li key={g.goals}>
                    <span>The goal is to: {g.Goal}, by: {g.By}</span>
                </li>
            ) )}
        </ul>
    )
}



