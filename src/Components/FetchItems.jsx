import { useState, useEffect } from "react";

export const DataFetcher = ({render, url}) => {
    const [data, setData] = useState([])

    useEffect( () => {
        if(url.includes("desserts")) {
            setData(["Cake", "Icecream", "Pie", "Brownie"])
        }else {
            setData(["Water", "Juice", "Soda"])
        }
    }, [] )

    return render(data)
}

export const DessertsCount = () => {
    return(
        <DataFetcher
        url = "https://Littlelemon/desserts"
        render={(data)=> <p>{data.length} desserts</p> } />
    )
}

export const DrinksCount = () => {
    return (
        <DataFetcher 
        url ="https://littlelemon/drinks"
        render = {(data) => <p>{data.length} drinks</p>}
        />
    )
}

export default function  FetchItems () {
    return(
         <div className="DDC">
            <header>Little lemon restaurant</header>
            <DessertsCount />
            <DrinksCount />
        </div>
 
    )
}