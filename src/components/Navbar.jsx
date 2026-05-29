import { Link } from "react-router-dom";

function Navbar() {

  return (
    <>
      <style>
        {`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .navbar{
          width:100%;
          position:sticky;
          top:0;
          z-index:999;
          backdrop-filter:blur(14px);
          background:rgba(245,247,251,0.78);
          border-bottom:1px solid #ececec;
        }

        .nav-container{
          width:100%;
          max-width:1250px;
          margin:auto;
          padding:18px 20px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:20px;
        }

        /* LOGO */

        .logo{
          text-decoration:none;
          font-size:28px;
          font-weight:900;
          letter-spacing:-1px;
          color:#111827;
          white-space:nowrap;
        }

        .logo span{
          color:#2563eb;
        }

        /* RIGHT */

        .right-section{
          display:flex;
          align-items:center;
          gap:20px;
        }

        .availability{
          background:#dcfce7;
          color:#166534;
          padding:10px 16px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
          white-space:nowrap;
        }

        /* LINKS */

        .links{
          display:flex;
          align-items:center;
          gap:12px;
        }

        .links a{
          text-decoration:none;
          color:#4b5563;
          font-size:15px;
          font-weight:700;
          padding:12px 18px;
          border-radius:14px;
          transition:0.3s;
          white-space:nowrap;
        }

        .links a:hover{
          background:white;
          color:#111827;
          box-shadow:0 8px 25px rgba(0,0,0,0.05);
        }

        /* BUTTON */

        .hire-btn{
          background:#111827;
          color:white !important;
        }

        .hire-btn:hover{
          background:black !important;
          transform:translateY(-2px);
        }

        /* MOBILE */

        @media(max-width:900px){

          .nav-container{
            flex-direction:column;
            align-items:flex-start;
          }

          .right-section{
            width:100%;
            flex-direction:column;
            align-items:flex-start;
            gap:16px;
          }

          .links{
            width:100%;
            overflow-x:auto;
            padding-bottom:4px;
          }

          .links::-webkit-scrollbar{
            display:none;
          }

        }

        @media(max-width:768px){

          .navbar{
            position:relative;
          }

          .logo{
            font-size:24px;
          }

          .links a{
            padding:10px 16px;
            font-size:14px;
          }

        }

        `}
      </style>

      <nav className="navbar">

        <div className="nav-container">

          {/* LOGO */}

          <Link
            to="/"
            className="logo"
          >
            Minesh <span>Rathva</span>
          </Link>

          {/* RIGHT */}

          <div className="right-section">

            <div className="availability">
              ● Available For Work
            </div>

            <div className="links">

              <Link to="/">
                Home
              </Link>

              <Link to="/projects">
                Projects
              </Link>

              <Link to="/achievements">
                Achievements
              </Link>
             <Link to="/skills">
                Skills
              </Link>
              <Link to="/contact">
                Contact
              </Link>
<Link to="/services">
                Services
              </Link>
              <a
                href="https://wa.me/917861964761?text=Hi%20I%20want%20to%20work%20with%20you"
                target="_blank"
                rel="noreferrer"
                className="hire-btn"
              >
                Hire Me
              </a>

            </div>

          </div>

        </div>

      </nav>
    </>
  )
}

export default Navbar;