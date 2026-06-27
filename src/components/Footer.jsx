function Footer() {
  return (
    <footer
      style={{
        background: "#fff",
        padding: "80px 120px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h2>Elementum</h2>
        </div>

        <div>
          <h4>Company</h4>
          <p>Home</p>
          <p>Studio</p>
          <p>Services</p>
        </div>

        <div>
          <h4>Terms</h4>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>

        <div>
          <h4>Follow Us</h4>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>Twitter</p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>hello@elementum.com</p>
          <p>+1 234 567 890</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;