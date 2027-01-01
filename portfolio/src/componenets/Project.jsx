import './Education.css';

function Education() {
    return (
        <div className="education">

            <h1>My Education</h1>

            <p className="edu-description">
                My educational journey and achievements.
            </p>

            <div className="education-timeline">

                <div className="edu-item">
                    <h2>01. School</h2>
                    <h3>Desabandhu School</h3>
                    <p>School Education</p>
                </div>

                <div className="edu-item">
                    <h2>02. Higher Secondary</h2>
                    <h3>Plus Two</h3>
                    <p>Higher Secondary Education</p>
                </div>

                <div className="edu-item">
                    <h2>03. College</h2>
                    <h3>Bachelor of Computer Application</h3>
                    <p>BCA Student</p>
                </div>

                <div className="edu-item">
                    <h2>04. Passing Year</h2>
                    <h3>2028</h3>
                    <p>Expected Graduation Year</p>
                </div>

            </div>

        </div>
    );
}

export default Education;