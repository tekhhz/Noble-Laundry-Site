import {useEffect, useState} from "react"

export default function RandomUserFetch () {
     const [user, setUser] = useState([])

     const fetchFunc = () => {
        fetch('https://randomuser.me/api/?results=1')
            .then( response => response.json() )
            .then( data => setUser(data) )
     }

     useEffect( () => {
        fetchFunc()
     }, [] )

     return Object.keys(user).length > 0 ?(
        <div>
            <h1>Data has been fetched</h1>
            <h2>Firstname: {user.results[0].name.first}</h2>
            <h2>Lastname: {user.results[0].name.last}</h2>
        </div>
     ) :
     <h1>Data Pending...</h1>
}