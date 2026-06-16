import { Link } from "react-router-dom";

export default function BookAliCard({
  image,
  title,
  subtitle,
  link,
  buttonText = "View Details",
}) {
  return (
    <div
      className="card h-100"
      style={{
        border: "4px solid #333",
        borderRadius: "12px",
        boxShadow: "inset 0 0 10px #000, 5px 5px 15px rgba(0,0,0,0.6)",
        position: "relative",
        overflow: "hidden",
      }}>
      {/* spine effect */}
      <div
        style={{
          content: '""',
          position: "absolute",
          left: "-15px",
          top: "0",
          bottom: "0",
          width: "20px",
          background: "linear-gradient(to right,#444,#222)",
          borderTopLeftRadius: "12px",
          borderBottomLeftRadius: "12px",
          boxShadow: "inset -2px 0 5px rgba(0,0,0,0.7)",
        }}></div>

      {/* page edges effect */}
      <div
        style={{
          content: '""',
          position: "absolute",
          right: "-10px",
          top: "10px",
          bottom: "10px",
          width: "10px",
          background: "repeating-linear-gradient(#eee 0px, #eee 2px, #ccc 3px)",
          borderTopRightRadius: "6px",
          borderBottomRightRadius: "6px",
        }}></div>

      {/* صورة */}
      <img
        src={image || "https://placehold.co/200x300"}
        alt={title}
        className="card-img-top"
        style={{
          height: "250px",
          objectFit: "cover",
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
        }}
      />

    
      <div
        className="card-body text-center"
        style={{ background: "#111", color: "#fff" }}>
        <h5 className="fw-bold">{title}</h5>
        {subtitle && <p style={{ color: "#aaa" }}>{subtitle}</p>}

        {link && (
          <Link
            to={link}
            className="btn fw-bold"
            style={{
              background: "linear-gradient(90deg,#11998e,#38ef7d)",
              color: "#fff",
              borderRadius: "6px",
              padding: "8px 16px",
              marginTop: "10px",
              display: "inline-block",
            }}>
            {buttonText}
          </Link>
        )}
      </div>
    </div>
  );
}
