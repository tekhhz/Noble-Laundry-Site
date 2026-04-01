import {useRef, useState} from "react"

const Calculator = () => {
    const inputRef = useRef(null)
    const resultRef = useRef(null)
    const [ result, setResult ] = useState(0)


    const plus = (e) => {
        e.preventDefault()
        setResult ( (result) => result + Number
        (inputRef.current.value) )
    }

    const minus = (e) => {
        e.preventDefault()
        setResult( (result) => result - Number 
         (inputRef.current.value))
    }

    const multiply = (e) => {
        e.preventDefault()
        setResult ( (result) => result * Number
         (inputRef.current.value) )
    }

    const divide = (e) => {
        e.preventDefault()
        setResult( (result) = result / Number 
         (inputRef.current.value) )
    }

    const resetResult = (e) => {
        e.preventDefault()
        setResult( (prevVal) => prevVal * 0 )
    }

    const resetInput = (e) => {
        e.preventDefault()
        inputRef.current.value = 0
    }

    return (
        <div className="App">
            <div>
                <h1>Simplest working Calculator</h1>
                <form>
                    <p ref={resultRef}>{result}</p>

                    <input
                    type ="number"
                    placeholder ="Type a number"
                    ref = {inputRef}
                    pattern = "[0 - 9]" />

                    <button onClick={plus}>Add</button>
                    <button onClick={minus}>Subtract</button>
                    <button onClick={multiply}>Multiply</button>
                    <button onClick={divide}>Divide</button>
                    <button onClick={resetInput}>Reset input</button>
                    <button onClick={resetResult}>Reset result</button>
                </form>
            </div>
        </div>
    )
}

export default Calculator