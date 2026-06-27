function Newsletter() {
  return (
    <>
      <section style={{ background: "#D7EEDD", padding: "100px 160px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        
        {/* Purple blob */}
        <svg width="120" height="160" viewBox="0 0 183 228" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", right: "80px", top: "30px" }}>
          <path d="M60.9994 227.653C47.1247 219.642 34.9637 208.977 25.2106 196.267C15.4576 183.557 8.30358 169.05 4.15702 153.575C0.0104423 138.099 -1.04745 121.959 1.04373 106.075C3.1349 90.1908 8.33419 74.8742 16.3447 60.9995C24.3553 47.1248 35.0202 34.9638 47.7306 25.2108C60.441 15.4577 74.948 8.3037 90.4232 4.15712C105.898 0.0105539 122.039 -1.04734 137.923 1.04383C153.807 3.13501 169.123 8.3343 182.998 16.3449L121.999 121.999L60.9994 227.653Z" fill="#934CEC"/>
        </svg>

        {/* Heading with arrows */}
        <div style={{ position: "relative", display: "inline-block" }}>

          {/* Arrow right */}
          <div style={{ position: "absolute", top: "-50px", right: "-150px", width: "120px", height: "80px" }}>
            <svg viewBox="0 0 178 123" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5435 122.809C13.2662 123.214 14.1804 122.956 14.5854 122.233L21.1855 110.457C21.5905 109.734 21.333 108.82 20.6103 108.415C19.8876 108.01 18.9735 108.267 18.5684 108.99L12.7017 119.458L2.23359 113.591C1.51092 113.186 0.596747 113.444 0.191733 114.167C-0.213281 114.889 0.0442324 115.803 0.766905 116.208L12.5435 122.809ZM13.2769 121.5L14.7207 121.093C13.2467 115.861 14.7418 106.161 25.4135 94.9465C36.0671 83.7509 55.7637 71.1882 90.2238 60.4319L89.7769 59L89.3299 57.5681C54.59 68.4118 34.37 81.1824 23.2402 92.8785C12.1286 104.555 9.97373 115.306 11.8331 121.907L13.2769 121.5ZM89.7769 59L90.2238 60.4319C124.946 49.5938 146.763 37.4335 159.932 26.5565C173.03 15.7387 177.777 6.00587 177.777 0L176.277 0L174.777 0C174.777 4.6608 170.874 13.628 158.022 24.2435C145.241 34.7998 123.808 46.8062 89.3299 57.5681L89.7769 59Z" fill="#FF6D6D"/>
            </svg>
          </div>

          {/* Arrow left */}
          <div style={{ position: "absolute", top: "-50px", left: "-150px", width: "120px", height: "80px", transform: "scaleX(-1)" }}>
            <svg viewBox="0 0 178 123" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.5435 122.809C13.2662 123.214 14.1804 122.956 14.5854 122.233L21.1855 110.457C21.5905 109.734 21.333 108.82 20.6103 108.415C19.8876 108.01 18.9735 108.267 18.5684 108.99L12.7017 119.458L2.23359 113.591C1.51092 113.186 0.596747 113.444 0.191733 114.167C-0.213281 114.889 0.0442324 115.803 0.766905 116.208L12.5435 122.809ZM13.2769 121.5L14.7207 121.093C13.2467 115.861 14.7418 106.161 25.4135 94.9465C36.0671 83.7509 55.7637 71.1882 90.2238 60.4319L89.7769 59L89.3299 57.5681C54.59 68.4118 34.37 81.1824 23.2402 92.8785C12.1286 104.555 9.97373 115.306 11.8331 121.907L13.2769 121.5ZM89.7769 59L90.2238 60.4319C124.946 49.5938 146.763 37.4335 159.932 26.5565C173.03 15.7387 177.777 6.00587 177.777 0L176.277 0L174.777 0C174.777 4.6608 170.874 13.628 158.022 24.2435C145.241 34.7998 123.808 46.8062 89.3299 57.5681L89.7769 59Z" fill="#FF6D6D"/>
            </svg>
          </div>

          <h2 style={{ fontSize: "100px", fontWeight: "400", lineHeight: "116px", marginBottom: "24px" }}>
            Subscribe to<br />our newsletter
          </h2>
        </div>

        <p style={{ maxWidth: "557px", margin: "0 auto 40px", fontSize: "24px", lineHeight: "36px" }}>
          To make your stay special and even more memorable
        </p>

        <button style={{ padding: "20px 48px", borderRadius: "100px", border: "none", background: "#000", color: "#fff", fontSize: "20px", fontWeight: "700", cursor: "pointer" }}>
          Subscribe Now
        </button>
      </section>

      <footer style={{ background: "#D7EEDD", padding: "60px 160px", borderTop: "1px solid #000" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "40px", marginBottom: "60px" }}>
          <div>
            <h3 style={{ fontSize: "28px", fontWeight: "400" }}>Elementum</h3>
          </div>
          <div>
            <h4 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "16px" }}>Company</h4>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>Home</li><li>Studio</li><li>Services</li><li>Blog</li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "16px" }}>Terms</h4>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>Privacy Policy</li><li>Terms and Conditions</li><li>Explore</li><li>Accessibility</li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "16px" }}>Follow Us</h4>
            <ul style={{ listStyle: "none", padding: 0, lineHeight: "2" }}>
              <li>Instagram</li><li>LinkedIn</li><li>Twitter</li>
            </ul>
          </div>
          <div>
            <h4 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "16px" }}>Contact</h4>
            <p style={{ fontSize: "18px", lineHeight: "2" }}>
              hello@elementum.com<br />+1 234 567 890
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.2)", paddingTop: "24px", textAlign: "center", fontSize: "18px", opacity: "0.7" }}>
          2022 Elementum. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default Newsletter;