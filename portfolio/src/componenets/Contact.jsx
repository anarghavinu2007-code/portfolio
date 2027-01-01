import'./Contact.css'
<contact></contact>
function Contact(){
return(
    <div className="contact-container">
        <h1>Contact me</h1>
        <div classname="contact -info">
            <p><strong>Email</strong>anarghavinu2007@gmail.com</p>
            <p><strong>Phone</strong>9645914346</p>
            <p><strong>Location</strong>Kerala</p>
            <p><strong>LinkedIn</strong>linkedin</p>
        </div>
        <div className ="contact-form">
            <h2>Contact Form</h2>
            <form>
                <label>name</label>
                <input type="text" placeholder="enter your name"/>
                <label>email</label>
                <input type="email" placeholder="enter your email"/>
                <label>message</label>
                <textarea placeholder="enter your message"></textarea>
                <button type="submit"></button>
            </form>
        
        </div>
    </div>
);
}  
export default Contact;
