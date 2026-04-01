import {useState} from 'react'

function InputComponent () {
    const [Form, setForm] = useState({
        FirstName: 'Emmanuel',
        LastName: 'Karibo',
        Email: 'kariboemmanuel35@gmail.com'
    })




    return (
        <>
        <label>
            FIRSTNAME:
            <input value={Form.FirstName} 
            onChange={e => {setForm({...Form,
                FirstName: e.target.value
             })}}/>
        </label>

        <label>
            LASTNAME:
            <input value={Form.LastName} 
            onChange={e => { setForm({...Form,
                LastName: e.target.value
            })}} />
        </label>

        <label>
            EMAIL:
            <input value={Form.Email} onChange={e => setForm({...Form,
            Email: e.target.value
            })} />
        </label>

        <button onClick={setForm}>
            Reset
        </button>
        <p>{Form.FirstName} {''}</p>
        <p>{Form.LastName} {''}</p>
        <p>{Form.Email}</p>
        </>
    )
}

export default InputComponent