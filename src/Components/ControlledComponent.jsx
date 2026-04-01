import { useState } from 'react'

function ControlledComponent () {

  const [name, setName] = useState ("");

  const handleSubmit = (e) => {
    e.preventDefault()
    setName("")
    console.log("Submitted successfully")

  }
  return (
    <div className='App'>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <label htmlFor='name' >Name: </label>
          <input type = 'text'
          id='name' 
          placeholder = 'Name' 
          value = {name} 
          onChange = { (e) => {setName(e.target.value)} }/>
          <div>
            <button type = 'submit'
             disabled ={!name} > Submit </button>
          </div>
        </fieldset>
      </form>
    </div>
  )
}


export default ControlledComponent