import {useEffect} from "react"

export default function setConsoleLog (varName) {
    useEffect( () => 
    setConsoleLog(varName), [varName] )
}