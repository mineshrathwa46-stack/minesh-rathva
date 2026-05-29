import {
  FaWhatsapp,
  FaGithub,
  FaInstagram,
  FaLinkedin
} from "react-icons/fa";
function Contact() {

  return (
    <>
      <style>
        {`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          background:#f5f7fb;
          font-family:Inter,sans-serif;
        }

        .contact-page{
          width:100%;
          min-height:100vh;
          padding:60px 20px;
        }

        .container{
          width:100%;
          max-width:1200px;
          margin:auto;
        }

        .contact-wrapper{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:30px;
        }

        /* LEFT */

        .contact-info{
          background:white;
          border-radius:36px;
          padding:40px;
          border:1px solid #ececec;
          box-shadow:0 10px 35px rgba(0,0,0,0.04);
        }

        .contact-tag{
          display:inline-block;
          background:#f3f4f6;
          padding:10px 16px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
          margin-bottom:24px;
        }

        .contact-info h1{
          font-size:clamp(42px,7vw,72px);
          line-height:1;
          letter-spacing:-3px;
          margin-bottom:24px;
          color:#111827;
        }

        .contact-info p{
          color:#6b7280;
          line-height:1.9;
          font-size:17px;
          margin-bottom:40px;
        }

        .info-box{
          background:#f7f7f7;
          border-radius:24px;
          padding:22px;
          margin-bottom:18px;
        }

        .info-box h3{
          font-size:18px;
          margin-bottom:10px;
          color:#111827;
        }

        .info-box span{
          color:#6b7280;
          font-size:15px;
        }

        /* FORM */

        .form-card{
          background:white;
          border-radius:36px;
          padding:40px;
          border:1px solid #ececec;
          box-shadow:0 10px 35px rgba(0,0,0,0.04);
        }

        .form-title{
          font-size:34px;
          margin-bottom:30px;
          color:#111827;
          font-weight:900;
        }

        .form{
          display:flex;
          flex-direction:column;
          gap:20px;
        }

        input,
        textarea{
          width:100%;
          padding:18px;
          border-radius:18px;
          border:1px solid #ececec;
          background:#f7f7f7;
          outline:none;
          font-size:15px;
          transition:0.3s;
        }

        input:focus,
        textarea:focus{
          border-color:#111827;
          background:white;
        }

        textarea{
          min-height:160px;
          resize:none;
        }

        .submit-btn{
          border:none;
          background:#111827;
          color:white;
          padding:18px;
          border-radius:18px;
          font-size:15px;
          font-weight:700;
          cursor:pointer;
          transition:0.3s;
        }

        .submit-btn:hover{
          transform:translateY(-4px);
        }

        .socials{
          display:flex;
          gap:14px;
          margin-top:25px;
          flex-wrap:wrap;
        }

        .social-btn{
          text-decoration:none;
          background:#f3f4f6;
          color:#111827;
          padding:14px 18px;
          border-radius:16px;
          font-weight:700;
          transition:0.3s;
        }

        .social-btn:hover{
          background:#111827;
          color:white;
        }

        @media(max-width:900px){

          .contact-wrapper{
            grid-template-columns:1fr;
          }

        }

        @media(max-width:768px){

          .contact-page{
            padding:30px 14px;
          }

          .contact-info,
          .form-card{
            padding:26px;
            border-radius:28px;
          }

          .contact-info h1{
            font-size:52px;
          }

          .contact-info p{
            font-size:16px;
          }

        }

        `}
      </style>

      <div className="contact-page">

        <div className="container">

          <div className="contact-wrapper">

            {/* LEFT */}

            <div className="contact-info">

              <div className="contact-tag">
                📩 CONTACT ME
              </div>

              <h1>
                Let's Work Together
              </h1>

              <p>
                Have a project idea, app requirement or
                business collaboration? Feel free to
                contact me anytime.
              </p>

              <div className="info-box">

                <h3>
                  WhatsApp
                </h3>

                <span>
                  +91 7861964761
                </span>

              </div>

              <div className="info-box">

                <h3>
                  Email
                </h3>

                <span>
                  mineshrathwa46@gmail.com
                </span>

              </div>

              <div className="info-box">

                <h3>
                  Location
                </h3>

                <span>
                 Vadodara, Gujarat, India
                </span>

              </div>

              <div className="socials">

                <a
                  href="https://wa.me/917861964761"
                  target="_blank"
                  className="social-btn"
                >
                  < FaWhatsapp />
                </a>

                <a
                  href="https://www.instagram.com/minesh._rtw"
                  target="_blank"
                  className="social-btn"
                >
                 <  FaInstagram />
                </a>

                <a
                  href="https://github.com/mineshrathwa46-stack"
                  target="_blank"
                  className="social-btn"
                >
                  < FaGithub />
                </a>

              </div>

            </div>

            {/* RIGHT */}

            <div className="form-card">

              <h2 className="form-title">
                Send Message
              </h2>

              <form className="form">

                <input
                  type="text"
                  placeholder="Your Name"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                />

                <textarea
                  placeholder="Write your message..."
                ></textarea>

                <button
                  type="submit"
                  className="submit-btn"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default Contact;