function Testimonials() {
  return (
    <div style={{ position: "relative", width: "100%", height: "700px", overflow: "hidden" }}>

      <img src="/person4.png" alt="" style={{ position: "absolute", width: "125px", height: "125px", borderRadius: "50%", objectFit: "cover", left: "80px", top: "20px" }} />
      <img src="/person1.png" alt="" style={{ position: "absolute", width: "74px", height: "74px", borderRadius: "50%", objectFit: "cover", left: "30px", top: "200px" }} />
      <img src="/person2.png" alt="" style={{ position: "absolute", width: "200px", height: "200px", borderRadius: "50%", objectFit: "cover", left: "100px", top: "300px" }} />
      <img src="/person3.png" alt="" style={{ position: "absolute", width: "123px", height: "123px", borderRadius: "50%", objectFit: "cover", left: "20px", top: "530px" }} />
      <img src="/person5.png" alt="" style={{ position: "absolute", width: "146px", height: "146px", borderRadius: "50%", objectFit: "cover", right: "150px", top: "20px" }} />
      <img src="/person6.png" alt="" style={{ position: "absolute", width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", right: "40px", top: "140px" }} />
      <img src="/person7.png" alt="" style={{ position: "absolute", width: "112px", height: "112px", borderRadius: "50%", objectFit: "cover", right: "200px", top: "280px" }} />
      <img src="/person8.png" alt="" style={{ position: "absolute", width: "240px", height: "240px", borderRadius: "50%", objectFit: "cover", right: "20px", top: "380px" }} />

      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: "680px", textAlign: "center", zIndex: 20 }}>
        <h2 style={{ fontSize: "52px", fontWeight: "400", lineHeight: "66px", marginBottom: "40px" }}>
          <span style={{ position: "relative", display: "inline-block" }}>
            <svg width="120" height="55" viewBox="0 0 172 80" style={{ position: "absolute", left: "-12px", top: "5px", zIndex: -1 }}>
              <rect width="172" height="80" rx="40" fill="#D7EEDD" />
            </svg>
            What
          </span>{" "}our customer<br />
          says About{" "}
          <span style={{ position: "relative", display: "inline-block" }}>
            Us
            <svg width="90" height="16" viewBox="0 0 372 33" style={{ position: "absolute", left: "-5px", bottom: "-10px", zIndex: -1 }}>
              <path d="M45.0339 1.5H336.4L0.0641632 15.9H371.064L183.066 31.5" stroke="#FFC250" strokeWidth="3" fill="none" />
            </svg>
          </span>
        </h2>

        <div style={{ background: "rgba(215,238,221,0.4)", borderRadius: "60px", padding: "40px 56px", fontSize: "20px", lineHeight: "34px", textAlign: "center" }}>
          <div style={{ fontSize: "60px", color: "#aaa", lineHeight: "0.8", marginBottom: "16px", textAlign: "left" }}>"</div>
          <p>Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.</p>
          <div style={{ fontSize: "60px", color: "#aaa", lineHeight: "0.8", textAlign: "right", marginTop: "16px" }}>"</div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;