import {useMealsListContext} from '../Providers/MealsProviders'

const {meals} = useMealsListContext()

const MealsList = () => {

return (
    <div>
        <h1>Meals list using context API</h1>
        {meals.map ( (meals, index) => (
            <h2 key={index}> {meal}</h2>
        ))}
    </div>
)
}

export default MealsList