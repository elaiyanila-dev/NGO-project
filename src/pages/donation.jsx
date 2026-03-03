import scanner from "../assets/scanner.jpeg";
import { useState, useEffect } from "react";

function DonationPage() {

    // const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Count changed:", count);
//   }, [count]);


  return (
    <>
    {/* <button onClick={() => setCount(count + 1)}>
      Click{count}
    </button> */}
    <div style={styles.page}>
      <h2 style={styles.title}>Donate to Our NGO</h2>

      <div style={styles.mainRow}>
        {/* Left - QR */}
        <div style={styles.left}>
          <img
            src={scanner}
            alt="QR Code"
            style={styles.qr}
          />
          <p style={styles.scanText}>Scan & Pay</p>
        </div>

        {/* Right - Details */}
        <div style={styles.right}>
          <div style={styles.item}>
            <span style={styles.label}>Account No</span>
            <span style={styles.value}>123456789012</span>
          </div>

          <div style={styles.item}>
            <span style={styles.label}>IFSC Code</span>
            <span style={styles.value}>SBIN0001234</span>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

const styles = {
  page: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "16px",
    fontFamily: "Arial"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  mainRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
    gap: "20px",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "16px"
  },

  left: {
    flex: 1,
    textAlign: "center"
  },

  right: {
    flex: 2
  },

  qr: {
    width: "160px",
    height: "160px",
    objectFit: "contain",
    border: "1px solid #ccc",
    padding: "8px",
    borderRadius: "8px"
  },

  scanText: {
    marginTop: "8px",
    fontWeight: "600"
  },

  item: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "16px"
  },

  label: {
    fontSize: "13px",
    color: "#777"
  },

  value: {
    fontSize: "16px",
    fontWeight: "600",
    marginTop: "4px"
  }
};

export default DonationPage;