import "./About.css";

function About() {
    return (
        <div className="about-container">

            <div className="about-content">

                <h1>About Me</h1>

                <div className="about-line"></div>

                <h2>Hello, I'm <span>Anargha</span></h2>

                <p className="about-description">
                    I am a Bachelor of Computer Applications (BCA)
                    student with a strong interest in web development
                    and programming. I enjoy learning new technologies,
                    exploring creative ideas, and building attractive
                    and user-friendly websites.
                </p>

                <h2 className="interest-title">My Interests</h2>

                <div className="interest-box">

                    <div className="interest-card">
                        <h3>Web Development</h3>
                        <p>Creating modern and responsive websites.</p>
                    </div>

                    <div className="interest-card">
                        <h3>Programming</h3>
                        <p>Learning coding and solving problems.</p>
                    </div>

                    <div className="interest-card">
                        <h3>Designing</h3>
                        <p>Exploring creative and beautiful designs.</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default About;