// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav style={{ padding: "15px", background: "#f3f3f3" }}>
//       <Link to="/">Home</Link> |{" "}
//       <Link to="/about">About</Link> |{" "}
//       <Link to="/activities">Activities</Link> |{" "}
//       <Link to="/gallery">Gallery</Link> |{" "}
//       <Link to="/contact">Contact</Link>
//     </nav>
//   );
// }

// export default Navbar;

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Ashram</div>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/about">About</Link>
        <Link style={styles.link} to="/activities">Programs</Link>
        <Link style={styles.link} to="/contact">Contact</Link>

        <button style={styles.button}>Donate</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "70px",
    padding: "0 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#efeede"
  },
  logo: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#2f5d3a"
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "22px"
  },
  link: {
    textDecoration: "none",
    color: "#444",
    fontWeight: 500
  },
  button: {
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    background: "#d9a441",
    color: "#fff",
    cursor: "pointer"
  }
};

export default Navbar;