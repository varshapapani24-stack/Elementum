function Services() {
  return (
    <section
      style={{
        maxWidth: "1200px",
        margin: "180px auto",
        position: "relative",
           overflow: "visible",
      }}
      
    >
        <svg
  viewBox="0 0 1483 654"
  style={{
    position: "absolute",
    width: "520px",
    height: "240px",
    right: "-220px",
    top: "-100px",
    zIndex: 0,
    pointerEvents: "none",
  }}
>
  <path
    d="M1488.65 134.467C1446.64 22.3687 1055.93 -89.3365 963 120.86C835.832 408.503 777.269 398.935 693.689 397.279C610.11 395.623 306.809 225.312 181.153 337.967C41.357 463.299 144.653 654.467 12.6534 618.727"
    stroke="#FF7171"
    strokeWidth="4"
    fill="none"
  />
</svg>
      <h2
        style={{
          fontSize: "48px",
          fontWeight: "400",
          lineHeight: "52px",
          marginBottom: "60px",
          position: "relative",
          zIndex: 2,
        }}
      >
        What we{" "}
        <span style={{ position: "relative", display: "inline-block" }}>
          <svg width="110" height="50" viewBox="0 0 172 80"
            style={{ position: "absolute", left: "-10px", top: "8px", zIndex: -1 }}>
            <rect width="172" height="80" rx="40" fill="#D7EEDD" />
          </svg>
          can
        </span>
        <br />
        <span style={{ position: "relative", display: "inline-block" }}>
          offer
          <svg width="120" height="16" viewBox="0 0 372 33"
            style={{ position: "absolute", left: "-5px", bottom: "-8px", zIndex: -1 }}>
            <path d="M45.0339 1.5H336.4L0.0641632 15.9H371.064L183.066 31.5" stroke="#FFC250" strokeWidth="3" fill="none"/>
          </svg>
        </span>{" "}
        you!
      </h2>

      {/* Row 1 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #ddd", padding: "24px 0" }}>
        <div style={{ width: "180px", fontSize: "12px", lineHeight: "18px" }}>
          Office of multiple<br />interest content
        </div>
        <div style={{ fontSize: "26px", fontWeight: "400" }}>
          Collaborative &amp; partnership
        </div>
        <div style={{ fontSize: "30px" }}>→</div>
      </div>

      {/* Row 2 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #ddd", padding: "24px 0" }}>
        <div style={{ width: "180px", fontSize: "12px", lineHeight: "18px" }}>
          The hanger US Air force<br />digital experimental
        </div>
        <div style={{ fontSize: "26px", fontWeight: "400" }}>
          We talk about our weight
        </div>
        <div style={{ fontSize: "30px" }}>→</div>
      </div>
{/* Row 3 */}
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #ddd",
    borderBottom: "1px solid #ddd",
    padding: "24px 0",
  }}
>
  <div
    style={{
      width: "180px",
      fontSize: "12px",
      lineHeight: "18px",
    }}
  >
    Delta faucet content,
    <br />
    social, digital
  </div>

  <div
    style={{
      position: "relative",
      fontSize: "26px",
      fontWeight: "400",
    }}
  >
    Piloting digital confi

    <span
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      dence

      <div
        style={{
          position: "absolute",
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          background:
            "linear-gradient(45deg,#ffcc00,#ff6600,#00cc66)",
          left: "-20px",
          top: "-30px",
          zIndex: -1,
        }}
      />
    </span>
  </div>

  <div style={{ fontSize: "30px" }}>→</div>
</div>
    </section>
  );
}

export default Services;