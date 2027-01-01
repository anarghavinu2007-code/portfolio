import './Education.css';

function Education() {
    return (
        <div className="education-container">

            <h1>My Education</h1>

            <div className="education-line"></div>

            <p className="education-description">
                My academic journey and educational qualifications.
            </p>

            <div className="education-content">

                <div className="edu-item">
                    <h2>School</h2>
                    <h3>Desabandhu School</h3>
                    <p>School Education</p>
                </div>

                <div className="edu-item">
                    <h2>Higher Secondary</h2>
                    <h3>Higher Secondary Education</h3>
                    <p>Plus Two</p>
                </div>

                <div className="edu-item">
                    <h2>College</h2>
                    <h3>Bachelor of Computer Applications</h3>
                    <p>BCA Student</p>
                </div>

                <div className="edu-item">
                    <h2>Passing Year</h2>
                    <h3>2028</h3>
                    <p>Expected Graduation Year</p>
                </div>

            </div>

        </div>
    );
}

export default Education;