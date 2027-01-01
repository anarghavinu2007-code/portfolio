import './Skill.css';

function Skill() {
    return (
        <div className="skill-container">

            <h1>My Skills</h1>

            <p className="skill-description">
                My technical knowledge and personal skills.
            </p>

            <div className="skill-content">

                {/* Technical Skills */}

                <div className="skill-box">

                    <h2>Technical Skills</h2>

                    <div className="skill-item">
                        <h3>HTML</h3>
                        <div className="skill-bar">
                            <div className="html"></div>
                        </div>
                    </div>

                    <div className="skill-item">
                        <h3>CSS</h3>
                        <div className="skill-bar">
                            <div className="css"></div>
                        </div>
                    </div>

                    <div className="skill-item">
                        <h3>JavaScript</h3>
                        <div className="skill-bar">
                            <div className="javascript"></div>
                        </div>
                    </div>

                    <div className="skill-item">
                        <h3>React JS</h3>
                        <div className="skill-bar">
                            <div className="react"></div>
                        </div>
                    </div>

                </div>

                {/* Soft Skills */}

                <div className="skill-box">

                    <h2>Soft Skills</h2>

                    <div className="soft-skill">
                        <span>Communication</span>
                    </div>

                    <div className="soft-skill">
                        <span>Teamwork</span>
                    </div>

                    <div className="soft-skill">
                        <span>Problem Solving</span>
                    </div>

                    <div className="soft-skill">
                        <span>Time Management</span>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Skill;