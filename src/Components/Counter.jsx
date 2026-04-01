import {useMealsListContext} from '../providers/MealsProvider'

const Counter = () => {
    const {meals} = useMealsListContext()

    return(
        <div>
           <h1>Number of meals Today: {meals.length}</h1>
        </div>
    )
}