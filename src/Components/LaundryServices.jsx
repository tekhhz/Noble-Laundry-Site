const services = [
    {
        title: 'Ironing and Pressing',
        description: 'Crisp finishing for shirts, trousers, bedsheets, curtains and uniforms.'
    },
    {
        title: 'Wash and Fold',
        description: 'Everyday Laundry professionally washed, dried, folded and packaged neatly.'
    },
    {
        title: 'Stain removal',
        description: 'Advanced treatment for stubborn clothes while preserving fabric quality.'
    },
    {
        title: 'Beddings and Curtains',
        description: 'Professional cleaning for duvets, blankets, bedsheets, pillowcaseses and curtains.'
    }
]

export default function LaundryServices () {

    return (
    <section className="section services" id="services">
        <div className="container">
            <div className="section-header">
                <p className="section-tag">Our Services</p>
                <h2>Professional Laundry and dry cleaning services for every need</h2>
                <p>We handle every wear, premium garments, household fabrics and business laundry with care and precision</p>
            </div>

            <div className="service-grid">
                {
                    services.map ( (service, index) =>(
                        <div className="service-card" key={index}>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                     ) )
                }
            </div>
        </div>
    </section>
 )
}