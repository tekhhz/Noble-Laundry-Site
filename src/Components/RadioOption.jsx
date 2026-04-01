import * as React from 'react'

export const RadioGroup = ({onChange, selected, children}) => {
    const RadioOptions = React.Children.map(children, (child)=>{
        React.cloneElement(child, {
            onChange,
            checked: child.props.value === selected,
        })
    })
     return <div className='RadioGroup'>{RadioOptions}</div>
}

export default function RadioOption (value, onChange, children, checked) {
return(
    <div className='RadioOptions'>
        <input 
    type='radio'
    id={value}
    name='value'
    value={value}
    checked={checked}
    onChange={(e)=> onChange(e.target.value)}
    />

    <label htmlFor='value'>{children}</label>
    </div>
)
}