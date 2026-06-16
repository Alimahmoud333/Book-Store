export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "60vh",
       
      }}>
      <div
        className="book-card shadow-lg "
        style={{
          background: "#683210",
          color: "#fff",
          borderRadius: "12px",
          padding: "2rem",
          width: "400px",
          position: "relative",
          border: "4px solid #333",
          boxShadow: "inset 0 0 10px #000, 5px 5px 15px rgba(0,0,0,0.6)",
        }}>
        {/* spine effect */}
        <div
          style={{
            position: "absolute",
            left: "-12px",
            top: "0",
            bottom: "0",
            width: "20px",
            background: "linear-gradient(to right,#444,#222)",
            borderTopLeftRadius: "12px",
            borderBottomLeftRadius: "12px",
            boxShadow: "inset -2px 0 5px rgba(0,0,0,0.7)",
          }}></div>

        <h2 className="fw-bold mb-2 text-center">{title}</h2>
        <p className="text-white text-center">{subtitle}</p>
        {/* <hr style={{ borderColor: "#444" }} /> */}

        {children}
      </div>
    </div>
  );
}
