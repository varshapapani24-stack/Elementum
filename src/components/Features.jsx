import meeting from "../assets/images/meeting.png";
import laptop from "../assets/images/laptop.png";

function Features() {
  return (
    <section
      style={{
        maxWidth: "1200px",
        margin: "120px auto",
        padding: "0 40px",
          position: "relative",
      }}
    >
      {/* FEATURE 1 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "80px",
          marginBottom: "140px",
        }}
      >
    {/* LEFT TEXT */}
<div
  style={{
    width: "724px",
    position: "relative",
  }}
>
  {/* Yellow Scribble */}
  <svg
    width="372"
    height="33"
    viewBox="0 0 372 33"
    style={{
      position: "absolute",
      left: "0px",
      top: "58px",
      zIndex: 1,
    }}
  >
    <path
      d="M45.0339 1.5H336.4L0.0641632 15.9H371.064L183.066 31.5"
      stroke="#FFC250"
      strokeWidth="3"
      fill="none"
    />
  </svg>

  <h2
    style={{
      fontFamily: "Gerbil",
      fontWeight: "400",
      fontSize: "56px",
      lineHeight: "76px",
      color: "#000",
      position: "relative",
      zIndex: 2,
      marginBottom: "34px",
    }}
  >
    Tomorrow should
    <br />
    be better than{" "}
    <span
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      <svg
        width="170"
        height="60"
        viewBox="0 0 217 81"
        style={{
          position: "absolute",
          left: "-12px",
          top: "6px",
          zIndex: -1,
        }}
      >
        <rect
          width="217"
          height="81"
          rx="40.5"
          fill="#D7EEDD"
        />
      </svg>

      today
    </span>
  </h2>

  <p
    style={{
      marginTop: "20px",
      fontFamily: "Satoshi",
      fontWeight: "400",
      fontSize: "24px",
      lineHeight: "36px",
      color: "#000",
      width: "693px",
    }}
  >
    We are a team of strategists, designers,
    communicators, researchers. Together,
    we believe that progress only happens
    when you refuse to play things safe.
  </p>

  <div
    style={{
      marginTop: "40px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
    }}
  >
    <span style={{ fontSize: "18px" }}>
      Read more
    </span>

    <div
      style={{
        width: "100px",
        height: "2px",
        background: "#000",
      }}
    />
  </div>
</div>

        {/* RIGHT IMAGE */}
     <div
  style={{
    position: "relative",
    width: "500px",
    height: "450px",
    flexShrink: 0,
    marginTop: "40px",
  }}
>
            <div
  style={{
    position: "absolute",
    width: "260px",
    height: "260px",
    borderRadius: "50%",
    background: "#FF2020",
    filter: "blur(120px)",
    opacity: "0.18",
    left: "-80px",
    top: "40px",
    zIndex: 0,
  }}
/>
          {/* RED POLYGON */}
          <svg
            viewBox="0 0 233 227"
  style={{
  position: "absolute",
  top: "20px",
  left: "340px",
  width: "110px",
  height: "110px",
  transform: "rotate(15deg)",
  zIndex: 1,
}}
          >
            <path
              d="M45.3254 0L232.277 40.5018L186.952 226.343L0 185.841L45.3254 0Z"
              fill="#FF7171"
            />
          </svg>

          {/* MEETING IMAGE */}
       <img
  src={meeting}
  alt="meeting"
style={{
  position: "absolute",
  width: "380px",
  height: "380px",
  objectFit: "cover",
  borderRadius: "50%",
  display: "block",
  zIndex: 2,
  left: "80px",
  top: "40px",
}}
/>
        </div>
      </div>

         <svg
  viewBox="0 0 1483 654"
 style={{
  position: "absolute",
  width: "1500px",
  height: "600px",
  left: "100px",
  top: "380px",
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
         {/* FEATURE 2 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "100px",
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            position: "relative",
            width: "600px",
            height: "600px",
            flexShrink: 0,
          }}
        >
            <svg
  viewBox="0 0 238 201"
  style={{
    position: "absolute",
    width: "95px",
    height: "80px",
    left: "0px",
    top: "-10px",
    zIndex: 1,
  }}
>
  <path
    d="M118.646 0L237.291 200.25H3.05176e-05L118.646 0Z"
    fill="#FF7171"
  />
</svg>
<svg
  viewBox="0 0 238 201"
 style={{
  position: "absolute",
  width: "95px",
  height: "80px",
  left: "280px",
  top: "220px",
  zIndex: 3,
}}
>
  <path
    d="M118.645 0L237.291 200.25H0L118.645 0Z"
    fill="#FF7171"
  />
</svg>
 <img
            src={laptop}
            alt="laptop"
            style={{
  width: "340px",
  height: "340px",
  objectFit: "cover",
  borderRadius: "50%",
  display: "block",
  position: "relative",
  zIndex: 2,
}}
          />
        </div>

        {/* RIGHT TEXT */}
        <div style={{ width: "650px" }}>
        <h2
  style={{
    fontFamily: "Gerbil",
    fontWeight: "400",
    fontSize: "56px",
    lineHeight: "76px",
    color: "#000",
    marginBottom: "34px",
  }}
>
<span
  style={{
    position: "relative",
    display: "inline-block",
  }}
>
  <svg
    width="120"
    height="55"
    viewBox="0 0 172 80"
    style={{
      position: "absolute",
      left: "-10px",
      top: "8px",
      zIndex: -1,
    }}
  >
    <rect
      width="172"
      height="80"
      rx="40"
      fill="#D7EEDD"
    />
  </svg>

  See
</span>{" "}
how we can
<br />
help you{" "}
<span
  style={{
    position: "relative",
    display: "inline-block",
  }}
>
  progress

  <svg
    width="140"
    height="18"
    viewBox="0 0 372 33"
    style={{
      position: "absolute",
      left: "-10px",
      bottom: "-8px",
      zIndex: -1,
    }}
  >
    <path
      d="M45.0339 1.5H336.4L0.0641632 15.9H371.064L183.066 31.5"
      stroke="#FFC250"
      strokeWidth="3"
      fill="none"
    />
  </svg>
</span>
</h2>          
<p
  style={{
    fontFamily: "Satoshi",
    fontWeight: "400",
    fontSize: "24px",
    lineHeight: "36px",
    color: "#000",
    maxWidth: "693px",
    marginBottom: "50px",
  }}
>
  We add a layer of fearless insights and action that allows
  change makers to accelerate their progress in areas such as
  brand, design, digital, comms and social research.
</p>
         
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span style={{ fontSize: "18px" }}>
              Read more
            </span>

            <div
              style={{
                width: "100px",
                height: "2px",
                background: "#000",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;