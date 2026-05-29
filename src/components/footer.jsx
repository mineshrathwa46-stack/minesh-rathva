import {
  FaWhatsapp,
  FaGithub,
  FaInstagram,
  FaLinkedin
} from "react-icons/fa";

function Footer() {

  return (
    <>
      <style>
        {`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .footer{
          width:100%;
          background:white;
          border-top:1px solid #ececec;
          padding:70px 20px 30px;
          margin-top:80px;
        }

        .footer-container{
          width:100%;
          max-width:1250px;
          margin:auto;
        }

        .footer-top{
          display:grid;
          grid-template-columns:1.2fr 1fr 1fr;
          gap:40px;
          padding-bottom:50px;
          border-bottom:1px solid #ececec;
        }

        /* BRAND */

        .footer-logo{
          font-size:42px;
          font-weight:900;
          color:#111827;
          line-height:1;
          letter-spacing:-2px;
          margin-bottom:20px;
        }

        .footer-logo span{
          color:#2563eb;
        }

        .footer-desc{
          color:#6b7280;
          line-height:1.9;
          max-width:420px;
          font-size:15px;
        }

        /* LINKS */

        .footer-title{
          font-size:18px;
          font-weight:800;
          color:#111827;
          margin-bottom:24px;
        }

        .footer-links{
          display:flex;
          flex-direction:column;
          gap:16px;
        }

        .footer-links a{
          text-decoration:none;
          color:#6b7280;
          font-size:15px;
          transition:0.3s;
          width:fit-content;
        }

        .footer-links a:hover{
          color:#111827;
          transform:translateX(4px);
        }

        /* SOCIALS */

        .socials{
          display:flex;
          gap:16px;
          flex-wrap:wrap;
          margin-top:10px;
        }

        .social-btn{
          width:54px;
          height:54px;
          border-radius:18px;
          background:#f3f4f6;
          color:#111827;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:22px;
          transition:0.3s;
          text-decoration:none;
        }

        .social-btn:hover{
          background:#111827;
          color:white;
          transform:translateY(-4px);
        }

        /* BOTTOM */

        .footer-bottom{
          padding-top:30px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:20px;
          flex-wrap:wrap;
        }

        .copyright{
          color:#6b7280;
          font-size:14px;
        }

        .made{
          color:#6b7280;
          font-size:14px;
        }

        @media(max-width:900px){

          .footer-top{
            grid-template-columns:1fr;
          }

        }

        @media(max-width:768px){

          .footer{
            padding:50px 14px 25px;
          }

          .footer-logo{
            font-size:34px;
          }

          .footer-bottom{
            flex-direction:column;
            align-items:flex-start;
          }

        }

        `}
      </style>

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-top">

            {/* LEFT */}

            <div>

              <div className="footer-logo">
                Minesh <span>Rathva</span>
              </div>

              <p className="footer-desc">
                Frontend Developer, UI Designer and
                App Builder creating modern apps,
                gaming platforms and responsive web
                experiences with premium UI.
              </p>

            </div>

            {/* QUICK LINKS */}

            <div>

              <h3 className="footer-title">
                Quick Links
              </h3>

              <div className="footer-links">

                <a href="/">
                  Home
                </a>

                <a href="/projects">
                  Projects
                </a>

                <a href="/skills">
                  Skills
                </a>

                <a href="/contact">
                  Contact
                </a>

              </div>

            </div>

            {/* SOCIAL */}

            <div>

              <h3 className="footer-title">
                Connect
              </h3>

              <div className="socials">

                <a
                  href="https://wa.me/917861964761"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                >
                  <FaWhatsapp />
                </a>

                <a
                  href="https://github.com/minesh-rathva"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://instagram.com/minesh._rtw"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.linkedin.com/in/minesh-rathva-087206326"
                  target="_blank"
                  rel="noreferrer"
                  className="social-btn"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </div>

          {/* BOTTOM */}

          <div className="footer-bottom">

            <div className="copyright">
              © 2026 Minesh Rathva. All rights reserved.
            </div>

            <div className="made">
              Built with React & ❤️
            </div>

          </div>

        </div>

      </footer>
    </>
  )
}

export default Footer;