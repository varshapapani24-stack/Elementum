import "./Hero.css";
import avatars from "../assets/images/avatar.png";
function Hero() {
  return (
    <section
  style={{
    background: "#fff",
    textAlign: "center",
    paddingTop: "140px",
    paddingBottom: "80px",
    position: "relative",
    maxWidth: "1920px",
    margin: "0 auto",
  }}
>
    <div className="hero-decorations">
        <div className="left-red-curve">
  <svg width="73" height="366" viewBox="0 0 73 366" fill="none">
    <path
      d="M-0.125563 3.81958C32.8912 14.0867 91.0122 45.1979 59.3623 87.5062C19.8 140.391 -8.5 121.794 -8.5 157.245C-8.5 192.696 44.6348 192.696 44.6348 268.246C44.6348 328.686 2.95478 362.393 -8.5 361.812"
      stroke="#FF7171"
      strokeWidth="8"
    />
  </svg>
</div>

<div className="left-black-curve">
  <svg width="84" height="355" viewBox="0 0 84 355" fill="none">
    <path
      d="M3.99996 3.81927C36.9367 14.0704 103.271 45.1331 71.6979 87.3753C32.2314 140.178 4 121.61 4 157.005C4 192.4 57.006 192.4 57.006 267.833C57.006 328.179 15.427 351.389 4 350.809"
      stroke="#0E0E0E"
      strokeWidth="8"
    />
  </svg>
</div>
<div className="yellow-svg">
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 595 56"
    fill="none"
  >
      <path
        d="M72.1335 3H538.634L0.133545 27H594.134L293.134 53"
        stroke="#FFC250"
        strokeWidth="8"
      />
    </svg>
  </div>
<div className="purple-svg">
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 117 146"
    fill="none"
  >
      <path
        d="M77.8783 -4.93067e-06C86.7352 5.11355 94.4983 11.9216 100.724 20.0353C106.95 28.149 111.517 37.4095 114.164 47.2882C116.811 57.1668 117.486 67.4701 116.151 77.6097C114.816 87.7494 111.497 97.5268 106.384 106.384C101.27 115.241 94.4622 123.004 86.3484 129.23C78.2347 135.455 68.9742 140.022 59.0955 142.669C49.2169 145.316 38.9136 145.992 28.774 144.657C18.6344 143.322 8.85694 140.003 -7.20974e-06 134.889L38.9391 67.4446L77.8783 -4.93067e-06Z"
        fill="#934CEC"
      />
    </svg>
  </div>

</div>
      <h1
       style={{
  width: "100%",
  maxWidth: "1305px",
  fontSize: "82px",
  fontWeight: "400",
  lineHeight: "100px",
  margin: "0 auto",
  color: "#000",
}}
      >
        The{" "}
        <span>thinkers</span>{" "}
        and
       <br />
doers were ch
<span
  style={{
    background: "#FFC2EA",
    borderRadius: "50px",
    padding: "8px 24px",
    marginLeft: "5px",
  }}
>
  anging
</span>
<br />
the{" "}
        the{" "}
        <span
          style={{
            background: "#D7EEDD",
            borderRadius: "50px",
            padding: "0 12px",
          }}
        >
          status
        </span>{" "}
        Quo with
      </h1>

      <p
        style={{
          fontSize: "14px",
          lineHeight: "22px",
          maxWidth: "500px",
          margin: "25px auto 0",
          color: "#333",
        }}
      >
        We are a team of strategists, designers communicators,
        researchers. Together, we believe that progress only
        happens when you refuse to play things safe.
      </p>
      <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "150px",
  }}
>
 <img
  src={avatars}
  alt="avatars"
  style={{
    width: "1200px",
    maxWidth: "1200px",
    height: "auto",
    display: "block",
    margin: "0 auto",
  }}
/>
  </div>
    </section>
  );
}

export default Hero;