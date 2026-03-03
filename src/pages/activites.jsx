// function Activities() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Activities</h1>
//       <ul>
//         <li>Meditation</li>
//         <li>Yoga</li>
//         <li>Community Service</li>
//         <li>Spiritual Classes</li>
//       </ul>
//     </div>
//   );
// }

// export default Activities;

function Activities() {
  const activities = [
    {
      title: "Meditation",
      desc: "Guided meditation sessions to improve mental peace and spiritual growth.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW0A3PyFrXk5ALyjlj30FKS81A__9IG7fyLi3qUhGchFEJ48YDQhu2sxDapEghEXdBhRQ&usqp=CAU",
    },
    {
      title: "Yoga",
      desc: "Daily yoga practice to improve physical health and inner balance.",
      image:
        "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=1200",
    },
    {
      title: "Community Service",
      desc: "Helping local communities through food drives and social activities.",
      image:
        "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1200",
    },
    {
      title: "Spiritual Classes",
      desc: "Regular classes on spiritual values, life guidance and self awareness.",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        Our Activities
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
        }}
      >
        {activities.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "16px" }}>
              <h3 style={{ marginBottom: "8px" }}>{item.title}</h3>
              <p style={{ color: "#555", fontSize: "14px" }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Activities;