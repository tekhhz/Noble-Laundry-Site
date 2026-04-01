import {fireEvent, render, screen} from "@testing-library/react"
import OverviewForm from "./OverviewForm"

describe("Overview Form", ()=> {
    test("Submission is disabled if score is lower than 5 and there is no feedback", ()=> {
        //const handleSubmit = jest.fn()
        render(<OverviewForm/>)

        const rangeInput= screen.getByLabelText(/Score:/)
        fireEvent.change( rangeInput, { target: {value: "4"} } )

        const submitButton = screen.getByRole("Button")
        fireEvent.click(submitButton)

        expect(handleSubmit).not.toHaveBeenCalled()
        expect(submitButton).toHaveAttribute("disabled")
    })
})