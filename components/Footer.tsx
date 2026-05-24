export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-red-line" />

      <div className="footer-top" style={{ paddingTop: '80px' }}>
        {/* Brand */}
        <div>
          <div className="footer-brand">HARITH</div>
          <p style={{
            marginTop: '24px',
            fontSize: '13px',
            lineHeight: 1.8,
            color: 'rgba(255,255,255,0.5)',
            maxWidth: '280px'
          }}>
            Garden & Pest Clinic. Premium bio-solutions for the modern grower.
          </p>
        </div>

        {/* Shop */}
        <div className="footer-col">
          <p className="footer-col-title">Shop</p>
          <ul>
            <li><a href="#products">Pest Control</a></li>
            <li><a href="#products">Plant Care</a></li>
            <li><a href="#products">Gardening</a></li>
            <li><a href="#products">Hydroponics</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <p className="footer-col-title">Contact</p>
          <ul>
            <li><a href="mailto:hello@harith.in">hello@harith.in</a></li>
            <li><a href="tel:+919876543210">+91 98765 43210</a></li>
            <li><a href="#">WhatsApp</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="footer-col">
          <p className="footer-col-title">Info</p>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Shipping</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2024 Harith Garden & Pest Clinic. All rights reserved.</p>
        <p className="footer-copy" style={{ opacity: 0.2 }}>Designed by ANTIGRAVITY</p>
      </div>
    </footer>
  );
}
