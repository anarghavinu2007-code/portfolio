import "./Contact.css";

function Contact() {
    return (
        <div className="contact-container">

            <h1>Contact Me</h1>

            <div className="contact-line"></div>

            <p className="contact-description">
                Feel free to contact me for any queries,
                projects or opportunities.
            </p>

            <div className="contact-content">

                {/* Contact Information */}

                <div className="contact-info">

                    <h2>Get In Touch</h2>

                    <p>
                        <strong>Email:</strong>
                        anarghavinu2007@gmail.com
                    </p>

                    <p>
                        <strong>Phone:</strong>
                        9645914346
                    </p>

                    <p>
                        <strong>Location:</strong>
                        Kerala, India
                    </p>

                    <p>
                        <strong>LinkedIn:</strong>
                        <a href="https://www.linkedin.com/"
                           target="_blank"
                           rel="noreferrer">
                            LinkedIn Profile
                        </a>
                    </p>

                </div>

                {/* Contact Form */}

                <div className="contact-form">

                    <h2>Send Me a Message</h2>

                    <form>

                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                        />

                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                        />

                        <label>Message</label>
                        <textarea
                            placeholder="Enter your message"
                            rows="5"
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Contact;