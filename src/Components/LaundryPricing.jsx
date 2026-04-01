const pricingPlans = [
    {
        title: 'Basic Washing',
        price: '2,500 Naira',
        features: [
            'Up to 10 clothing items',
            'Wash and Fold services',
            '48 hrs delivery',
            'Standard fabric care',
        ]
    },
    {
        title: 'Premium care',
        price: '5,000 Naira',
        featured: true,
        features: [
            'Up to 20 clothing items',
            'Wash, fold and ironing',
            '24-hrs delivery',
            'Priority handling'
        ]
    },
    {
        title: 'Dry-Cleaning',
        price: 'From 1,500 Naira',
        features: [
            'Per item pricing',
            'Delicate garment handling',
            'Professionl Finishing',
            'Best for Suits, gowns, Uniforms'
        ]
    }
]

export default function LaundryPricing () {
    return (
        <section className="section pricing" id="pricing">
            <div className="container ">
                <div className="section-header">
                    <p className="section-tag">Pricing</p>
                    <h2>Affordable plans for every customer</h2>
                    <p>
                        Transparent pricing with quality service and excellent fabric Care
                    </p>
                </div>

                <div className="pricing-grid">
                    {
                        pricingPlans.map( (plan, index)=>(
                            <div className={`pricing-card ${plan.featured ? 'featured' : ''}`} key={index}>
                                {plan.featured && <span className="badge">Most popular</span>}
                                <h3>{plan.title}</h3>
                                <h4>{plan.price}</h4>
                                <ul>
                                    {plan.features.map( (feature, i)=> (
                                        <li key={i}>{feature}</li>
                                    ) )}
                                </ul>
                                <a href="#contact" className="btn btn-primary full-width">Choose plan</a>
                            </div>
                        ) )
                    }
                </div>
            </div>
        </section>
    )
}