// function Home() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Welcome to Our Ashram</h1>
//       <p>
//         Our ashram is a peaceful place for learning, meditation and service.
//       </p>
//     </div>
//   );
// }

// export default Home;
import About from "./about";
import Activities from "./activites";
import Contact from "./contact";
import Donation from "./donation";

function Home() {
  return (
    <>
    <div style={styles.hero}>
      <div style={styles.overlay}></div>

      <div style={styles.content}>
        <p style={styles.smallText}>
          TOGETHER FOR A PEACEFUL TOMORROW
        </p>

        <h1 style={styles.title}>
          Nurturing Life, <br />
          Empowering Souls
        </h1>

        <p style={styles.desc}>
          Our ashram is a peaceful place for learning, meditation,
          self-discipline and community service.
        </p>

        <div style={styles.actions}>
          <button style={styles.primaryBtn}>Our Programs</button>
          <button style={styles.secondaryBtn}>Make a Donation</button>
        </div>
      </div>
   
    </div>
    <About />
    <Activities />
    <Donation />
    <Contact />
    </>
   
  );
}

const styles = {
  hero: {
    height: "calc(100vh - 70px)",
    backgroundImage:
      "url('https://trizoneindia.com/wp-content/uploads/2025/02/Empowering-NGOs-with-Digital-Marketing_-A-Complete-Guide.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    alignItems: "center"
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.45)"
  },

  content: {
    position: "relative",
    color: "#fff",
    maxWidth: "700px",
    paddingLeft: "60px"
  },

  smallText: {
    letterSpacing: "2px",
    fontSize: "12px",
    marginBottom: "12px",
    color: "#f3d37a"
  },

  title: {
    fontSize: "56px",
    lineHeight: "1.1",
    marginBottom: "20px"
  },

  desc: {
    fontSize: "16px",
    maxWidth: "520px",
    marginBottom: "30px",
    color: "#eee"
  },

  actions: {
    display: "flex",
    gap: "16px"
  },

  primaryBtn: {
    padding: "12px 22px",
    borderRadius: "22px",
    border: "none",
    background: "#2f7d55",
    color: "#fff",
    cursor: "pointer"
  },

  secondaryBtn: {
    padding: "12px 22px",
    borderRadius: "22px",
    border: "none",
    background: "#d9a441",
    color: "#fff",
    cursor: "pointer"
  }
};

export default Home;