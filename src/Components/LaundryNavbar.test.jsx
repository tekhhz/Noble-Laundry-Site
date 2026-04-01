import {render, screen} from '@testing-library/react'
import '@testing-library/jest-dom'
import LaundryNavbar from './LaundryNavbar'

describe ('Navbar component', ()=>{
    test('renders navbar brand and link correctly', () =>{
        render(<LaundryNavbar />)

        expect(screen.getByText(/Noble Laundry Services/i)).toBeInTheDocument()
        expect(screen.getByText(/Home/i)).toBeInTheDocument()
        expect(screen.getByText(/Services/i)).toBeInTheDocument()
        expect(screen.getByText(/Pricing/i)).toBeInTheDocument()
        expect(screen.getByText(/Contact/i)).toBeInTheDocument()
    })
})