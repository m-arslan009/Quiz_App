export default function Loading() {
  return (
    <div className="loading">
      <div className="three-dot-loader" style={{ margin: "10px" }}>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
      <h1 style={{ margin: 0 }}>Loading Content...</h1>
    </div>
  );
}
