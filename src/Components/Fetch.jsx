import { useState, useEffect } from "react";

export default function Fetch () {
    const [btcData, setBtcData] = useState({})

    
    const fetchingData = () =>{
        fetch(`https://api.coindesk.com/v1/bpi/currentprice.json`)
            .then( (response) => response.json() )
            .then( (jsonData) => setBtcData(jsonData.bpi.USD) )
            .then( (error) => console.log(error) )
    }

    useEffect( () => {
        fetchingData()
    }, [] )

    return (
        <div>
            <h1>Current BTC/USD state</h1>
            <p>Code:{btcData.code}</p>
            <p>Symbol:{btcData.symbol}</p>
            <p>Description: {btcData.description}</p>
            <p>Rate: {btcData.rate}</p>
            <p>Rate-Float {btcData.rate_float}</p>
        </div>
    )
}