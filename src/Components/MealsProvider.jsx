import React from 'react'

const MealsContext = React.createContext()
 const todaysMeal = ['Baked Beans', 'Baked Sweet Potatoes', 'Baked Potatoes']

 const MealsProvider = ({children}) => {
    const [meals, setMeals] = React.useState(todaysMeal)

    return (
        <div>
        <MealsContext.Provider value={meals}>
            {children}
        </MealsContext.Provider>
        </div>
    )
 }

 export default MealsProvider