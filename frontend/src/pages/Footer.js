import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#212529",
        color: "white",
        marginTop: "40px",
        padding: "30px 0"
      }}
    >
      <div className="container">
        <div className="row text-center text-md-start">

          {/* ===== COLLEGE INFO ===== */}
          <div className="col-md-4 mb-3">
            <h5>🏫 Campus Guide</h5>
            <p>
              A digital platform helping students, faculty, and visitors
              explore campus buildings, labs, and events easily.
            </p>
          </div>

          {/* ===== CONTACT DETAILS ===== */}
          <div className="col-md-4 mb-3">
            <h5>Contact Us</h5>

            <p>
              <FaMapMarkerAlt />{" "}
              ABC College of Engineering,<br />
              Ooty, Tamil Nadu, India
            </p>

            <p>
              <FaEnvelope />{" "}
              campusguide@college.edu
            </p>

            <p>
              <FaPhone />{" "}
              +91 98765 43210
            </p>
          </div>

          {/* ===== SOCIAL MEDIA + MAP ===== */}
          <div className="col-md-4 mb-3">
            <h5>Connect With Us</h5>

            <div style={{ fontSize: "22px", marginBottom: "10px" }}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                style={iconStyle}
              >
                <FaFacebook />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                style={iconStyle}
              >
                <FaInstagram />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                style={iconStyle}
              >
                <FaTwitter />
              </a>
            </div>

            {/* GOOGLE MAP BUTTON */}
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              View Campus on Map
            </a>
          </div>

        </div>

        <hr style={{ borderColor: "#555" }} />

        <p className="text-center mb-0" style={{ fontSize: "14px" }}>
          © {new Date().getFullYear()} Campus Guide | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

const iconStyle = {
  color: "white",
  marginRight: "15px",
  textDecoration: "none"
};

export default Footer;