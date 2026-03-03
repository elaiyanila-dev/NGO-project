function Contact() {
  const sectionStyle = {
    padding: "80px 20px",
    backgroundColor: "#f4f6f2",
    fontFamily: "Arial, sans-serif",
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "36px",
    marginBottom: "10px",
    color: "#1f3d2b",
  };

  const subtitleStyle = {
    textAlign: "center",
    color: "#555",
    marginBottom: "50px",
  };

  const contentStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "40px",
    justifyContent: "space-between",
  };

  const infoStyle = {
    display: 'flex',
    flex: "1",
    flexDirection: 'row',
    justifyContent: "space-evenly",
    minWidth: "300px",
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
  };

  const formWrapperStyle = {
    flex: "1",
    minWidth: "300px",
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
  };

  const textareaStyle = {
    ...inputStyle,
    resize: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#c89b3c",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  const headingStyle = {
    color: "#1f3d2b",
    marginBottom: "10px",
  };

  const paragraphStyle = {
    margin: "4px 0",
    color: "#555",
    fontSize: "14px",
  };

  return (
    <section id="contact" style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={titleStyle}>Connect With Us</h2>
        <p style={subtitleStyle}>
          We’d love to hear from you. Reach out for volunteering, donations, or partnerships.
        </p>

        <div style={contentStyle}>
          {/* Contact Info */}
          <div style={infoStyle}>
            <div style={{ marginBottom: "25px" }}>
              <h3 style={headingStyle}>📍 Location</h3>
              <p style={paragraphStyle}>Seeds of Hope Ashram</p>
              <p style={paragraphStyle}>Village Shantipur, District Harmony</p>
              <p style={paragraphStyle}>State of Peace - 123456</p>
            </div>

            <div style={{ marginBottom: "25px" }}>
              <h3 style={headingStyle}>📞 Phone</h3>
              <p style={paragraphStyle}>+91 98765 43210</p>
              <p style={paragraphStyle}>+91 98765 43211</p>
            </div>

            <div style={{ marginBottom: "25px" }}>
              <h3 style={headingStyle}>✉️ Email</h3>
              <p style={paragraphStyle}>info@seedsofhope.org</p>
              <p style={paragraphStyle}>volunteer@seedsofhope.org</p>
            </div>

            <div>
              <h3 style={headingStyle}>🕐 Visit Hours</h3>
              <p style={paragraphStyle}>Monday - Saturday: 8:00 AM - 6:00 PM</p>
              <p style={paragraphStyle}>Sunday: 9:00 AM - 5:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          {/* <div style={formWrapperStyle}>
            <form>
              <input type="text" placeholder="Your Name" required style={inputStyle} />
              <input type="email" placeholder="Your Email" required style={inputStyle} />
              <input type="text" placeholder="Subject" required style={inputStyle} />
              <textarea
                placeholder="Your Message"
                rows="5"
                required
                style={textareaStyle}
              ></textarea>
              <button type="submit" style={buttonStyle}>
                Send Message
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
}

export default Contact;