import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container" style={{ padding: "90px 0", textAlign: "center" }}>
      <span className="eyebrow">404</span>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.6rem", margin: "10px 0 20px" }}>
        This screening doesn't exist.
      </h1>
      <Link to="/" className="btn btn--primary">
        Back to the lineup
      </Link>
    </div>
  );
}
