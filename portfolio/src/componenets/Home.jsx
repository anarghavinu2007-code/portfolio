import './Home.css';

function Home() {
    return (
        <section className="home">

            <div className="home-content">

                <h3>Welcome to My Portfolio</h3>

                <h1>Hello, I'm <span>Anargha</span> 👋</h1>

                <h2>BCA Student</h2>

                <p>
                    I am a BCA student passionate about
                    web development and technology.
                    I enjoy learning new skills,
                    exploring new technologies and
                    creating beautiful websites.
                </p>

                <a href="/contact" className="home-btn">
                    Contact Me
                </a>

            </div>

            <div className="home-image">
                <img src="/images/Anargha.jpeg" alt="Anargha" />
            </div>

        </section>
    );
}

export default Home;