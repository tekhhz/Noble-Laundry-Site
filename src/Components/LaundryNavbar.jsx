export default function LaundryNavbar () {
    return (
        <header className="navbar">
            <div className="container nav-container">
                <div className="logo">
                    <span>Noble Laundry Services</span>
                </div>

                <nav className="nav-links">
                    <a href="#services">Services</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#why-us">Why us</a>
                    <a href="#contacts">Contacts</a>
                </nav>
                <a href="#contacts" className="nav-btn">Book Pickup</a>
            </div>
        </header>
    )
}