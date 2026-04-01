import {createContext, useState} from 'react'

export const TheContext = createContext(null)

export default function TheContextProvider ({children}) {

    const [count, setCount] = useState(0)

    return(
        <TheContext.Provider value={{count, setCount}}>
            {children}
        </TheContext.Provider>
    )
}