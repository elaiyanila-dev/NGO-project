function About() {
  return (
    <section style={styles.section}>
      <div style={styles.container}>

        {/* Left image */}
        <div style={styles.imageWrap}>
          <img
            src="https://trizoneindia.com/wp-content/uploads/2025/02/Empowering-NGOs-with-Digital-Marketing_-A-Complete-Guide.webp"
            alt="Ashram service"
            style={styles.image}
          />
        </div>

        {/* Right content */}
        <div style={styles.content}>
          <p style={styles.smallTitle}>WHO WE ARE</p>

          <h2 style={styles.title}>
            Building a Peaceful Future,
            One Life at a Time
          </h2>

          <p style={styles.text}>
            Our ashram is dedicated to spiritual growth, education and
            compassionate service. We believe real change begins within
            individuals and spreads through community.
          </p>

          <p style={styles.text}>
            Through meditation, learning programs and social initiatives,
            we support people to live meaningful, balanced and responsible
            lives.
          </p>

          <button style={styles.button}>
            Learn More →
          </button>
        </div>

      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "90px 0",
    background: "#fbfaf4"
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 20px",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "60px",
    alignItems: "center"
  },

  imageWrap: {
    borderRadius: "18px",
    overflow: "hidden"
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block"
  },

  smallTitle: {
    letterSpacing: "2px",
    fontSize: "12px",
    fontWeight: "600",
    color: "#c89b3c",
    marginBottom: "12px"
  },

  title: {
    fontSize: "40px",
    lineHeight: "1.2",
    marginBottom: "20px",
    color: "#1f3d2b"
  },

  text: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#555",
    marginBottom: "16px"
  },

  button: {
    marginTop: "10px",
    padding: "12px 22px",
    borderRadius: "22px",
    border: "none",
    background: "#2f7d55",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 500
  }
};

export default About;