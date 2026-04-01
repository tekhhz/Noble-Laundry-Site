import './Portfolio.css'

export default function Portfolio () {
    const projects = [
        {
            title: "Laundry Website",
            description: "A modern website for a laundry and dry-cleaning Service",
            tech: "React + vite, CSS, responsive design",
            link: "#",
        },
    {
        title: "Weather App",
        description: "A responsive weather app that fetches live weather data using an API and displays the data clearly",
        tech: "React, API integration, responsive design",
        link: "#", 
    },
    {
        title: "Movie discovery app",
        description: "A movie search app with trending movies, detailed pages and clean card-based layout",
        tech: "React, react-router, API",
        link: "#", 
    },
    ]

    const skills = [
        "HTML5",
        "CSS3",
        "Javascript(ES6+)",
        "React.js",
        "vite",
        "Git & Github",
        "responsive design",        
        "API integration"
    ]
     
    return (
        <div className='Portfolio'>
            {/* Navbar*/}
            <header className='navbar'>
                <div className='container nav-content'>
                    <h1 className='logo'>Tekhhz.dev</h1>
                    <nav>
                        <ul className='nav-links'>
                            <li><a href='#about'>About</a></li>
                            <li><a href='#skill'>Skills</a></li>
                            <li><a href='#projects'>Projects</a></li>
                            <li><a href='#contact'>Contact</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className='hero'>
                <div className='container hero-content'>
                    <div className='hero-text'>
                        <p className='intro'>Frontend developer</p>
                        <h2>Hi, i'm <span>Emmanuel</span>
                        </h2>
                        <p className='hero-description'>
                            I build modern, responsive and user-friendly websites using react.
                            i am passionate about creating clean interface and practical web solutions for businesses and real users 
                        </p>
                        <div className='hero-buttons'>
                            <a href='#project' className='btn primary-btn'>Projects</a>
                            <a href='#contact' className='btn secondary-btn'>Contact</a>
                        </div>
                    </div>

                    <div className='hero-card'>
                        <div className='profile-box'>
                            <h3>Available for</h3>
                            <p>Portfolio projects</p>
                            <p>Business Websites</p>
                            <p>Font-end Development</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About */}
            <section id='about' className='section'>
                <div className='container'>
                    <h2 className='section-title'>About</h2>
                    <p className='section-text'>
                        I am a React frontend developer focused on building responsive websites.
                        I enjoy creating professional business websites and practical web applications that solves real problems.
                        I am currently improving my skill by building Portfolio projects and real-world client- ready websites.
                    </p>
                </div>
            </section>

            {/* Skills*/}
            <section id="skill" className="section dark-section">
                <div className="container">
                    <h2 className="section-title">Skills</h2>
                    <div className="skills-grid">
                        {skills.map((skill, index) => (
                            <div key ={index} className="skill-card">
                                {skill}
                            </div>
                        )
                        ) }
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="section">
                <div className="container">
                    <h2 className="section-title">Projects</h2>
                    <div className="projects-grid">
                        { projects.map ( (project, index) => (
                            <div key={index} className="project-card">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <small>{project.tech}</small>
                                <a href={project.link} className="project-link">
                                    View Projects
                                </a>
                            </div>
                        ) ) }
                    </div>
                </div>
            </section>

            { /* Contacts */ }
            <section id="contact" className="section">
                <div className="container">
                    <h2 className="section-title">Contact</h2>
                    <p className="section-text">
                        If you need a modern business website, portfolio sites and frontend project, feel free to reach out. 
                    </p>
                    
                    <div className="contact-box">
                        <p><strong>Email:</strong>techtekhhz@gmail.com</p>
                        <p><strong>Phone no:</strong>+2347043508282</p>
                        <p><strong>Location:</strong>Abuja, Nigeria.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>2026, Tekhhz. All rights reserved</p>
                </div>
            </footer>
        </div>
    )
}
