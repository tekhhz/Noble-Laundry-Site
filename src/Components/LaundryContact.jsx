export default function LaundryContact () {
    return(
        <section className="section contact" id="contacts">
            <div className="container ">
                <div className="section-header">
                    <p className="contact-tag">Contact us</p>
                    <h3>Book a pickup or visit our store</h3>
                    <p>Reach out today for fast, professional and affordable laundry solutions</p>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="contact-card">
                            <h3>Phone</h3>
                            <p>07036564312</p>
                        </div>
                        <div className="contact-card">
                            <h3>Email</h3>
                            <i>Needs update...</i>
                        </div>
                        <div className="contact-card">
                            <h3>Location</h3>
                            <p>Nation Wide</p>
                        </div>
                    </div>

                    <form className="contact-form">
                        <input type="text" placeholder="Full name"/>
                        <input type="tel" placeholder="phone number"/>
                        <input type="email" placeholder="Email Address"/>
                        <textarea rows='5' placeholder="Tell us the services you need..."></textarea>
                        <button type="submit" className="btn btn-primary">Send request</button>
                    </form>
                </div>
            </div>
        </section>
    )
}