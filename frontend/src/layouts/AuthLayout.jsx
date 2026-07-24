import libraryBg from "../assets/library-bg1.jpg";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        border: "solid 20px black",
        backgroundImage: `url(${libraryBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "20px",
      }}>
      <div
        className="book-card shadow-lg"
        style={{
          background: "rgba(104, 50, 16, 0.95)",
          color: "#fff",
          borderRadius: "12px",
          padding: "2rem",
          width: "400px",
          position: "relative",
          border: "4px solid #333",
          backdropFilter: "blur(4px)",
          boxShadow: "inset 0 0 10px #000, 5px 5px 20px rgba(0,0,0,0.7)",
        }}>
        <div
          style={{
            position: "absolute",
            left: "-12px",
            top: 0,
            bottom: 0,
            width: "20px",
            background: "linear-gradient(to right,#444,#222)",
            borderTopLeftRadius: "12px",
            borderBottomLeftRadius: "12px",
          }}
        />

        <h2 className="fw-bold text-center">{title}</h2>
        <p className="text-center">{subtitle}</p>

        {children}
      </div>
    </div>
  );
}
