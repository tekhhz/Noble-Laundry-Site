import {useRef} from 'react'

export default function TextFocusButton () {
    const inputEl = useRef(null);
    const onBottonClick = () => {
        inputEl.current.focus()
    }

    return (
        <>
          <input type='text' ref={inputEl} />
          <button onClick={onBottonClick}>
            Focus the input
          </button>
        </>
    )
}