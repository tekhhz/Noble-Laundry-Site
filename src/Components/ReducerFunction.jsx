import { useReducer } from "react";

const reducer = (state, action) => {
    if(action.type === "Buy_An_Item") return {money: state.money - 10}
    if(action.type === "Sell_An_Item") return {money: state.money +  100}
    if(action.type === "Celebrity_Visit") return {money: state.money + 5000}
    return state;
}

export default function ReducerFunction () {
 const initialState = {money: 100} 

 const [state, dispatch] = useReducer(reducer, initialState)
 return (
    <div>
        <h1>Wallet: {state.money}</h1>
        <button onClick={ ()=> { dispatch ( {type: "Buy_An_Item"} ) } }>Buy</button>
        <button onClick={ ()=>{dispatch ( {type: "Sell_An_Item"} )} } >Sell</button>
        <button  onClick={ ()=> {dispatch ( {type: "Celebrity_Visit"} )} }>Celeb</button>
    </div>
 )
}