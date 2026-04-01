import { useRef, useState} from "react"

function Operate () {
    const inputRef = useRef(null)
    const resultRef = useRef(null)
    const [result, setResult] = useState(0)

    function plus (f) {
        f.preventDefault()
        setResult ( (result) => {result + Number(
            inputRef.current.value
        )

        })
    }
    
    function minus (f) {
        f.preventDefault()
        setResult ( (result) => { result - Number(
            inputRef.current.value
        )
        })
    }

    function multiply (f) {
        f.preventDefault()
        setResult( (result) => { result * Number (
            inputRef.current.value
        )

        } )
    }

    function divide (f) {
        f.preventDefault()
        setResult( (result) => {
            result / Number (inputRef.current.value)
        } )
    }

    const resetInput = (f) => {
        f.preventDefault()
        inputRef.current.value = 0
    }

    const resetResult = (f) => {
        f.preventDefault()
        setResult ( (prevVal) => {prevVal * 0} )
    }

    return (
        <div>
            <h1>Simplest Working calculator</h1>
            <form>
                <p ref={resultRef}>{result}</p>
                <input 
                type="number"
                placeholder="input number"
                pattern="[0 - 9]"
                ref={inputRef}/>

                <div className="button">
                    <button onClick={plus}>Add</button>
                    <button onClick={minus}>Subtract</button>
                    <button onClick={multiply}>Multiply</button>
                    <button onClick={divide}> Divide</button>
                    <button onClick={resetInput}>Reset Input</button>
                    <button onClick={resetResult}>Reset Results</button>
                </div>
            </form>
        </div>
    )
}

export default Operate