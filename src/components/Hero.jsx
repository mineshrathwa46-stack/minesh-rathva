function Hero() {
  return (
    <>
      <style>
        {`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .hero{
          width:100%;
          min-height:92vh;
          display:flex;
          align-items:center;
          justify-content:center;
          padding:60px 20px;
          background:#f5f7fb;
        }

        .hero-container{
          width:100%;
          max-width:1250px;
          display:grid;
          grid-template-columns:1.1fr 0.9fr;
          gap:50px;
          align-items:center;
        }

        .hero-tag{
          display:inline-block;
          background:white;
          border:1px solid #ececec;
          padding:12px 18px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
          margin-bottom:24px;
          box-shadow:0 10px 30px rgba(0,0,0,0.04);
        }

        .hero h1{
          font-size:clamp(52px,8vw,95px);
          line-height:1;
          letter-spacing:-4px;
          color:#111827;
          font-weight:900;
          margin-bottom:24px;
        }

        .hero span{
          color:#2563eb;
        }

        .hero p{
          font-size:19px;
          line-height:1.9;
          color:#6b7280;
          max-width:650px;
        }

        .hero-buttons{
          display:flex;
          gap:18px;
          margin-top:38px;
          flex-wrap:wrap;
        }

        .hero-btn{
          padding:16px 28px;
          border-radius:18px;
          text-decoration:none;
          font-weight:700;
          transition:0.3s;
        }

        .hero-btn.dark{
          background:#111827;
          color:white;
        }

        .hero-btn.light{
          background:white;
          color:#111827;
          border:1px solid #ececec;
        }

        .hero-btn:hover{
          transform:translateY(-4px);
        }

        .hero-card{
          background:white;
          border-radius:36px;
          padding:28px;
          border:1px solid #ececec;
          box-shadow:0 15px 40px rgba(0,0,0,0.05);
        }

        .card-top{
          display:flex;
          align-items:center;
          gap:16px;
          margin-bottom:28px;
        }

        .avatar{
          width:70px;
          height:70px;
          border-radius:22px;
          object-fit:cover;
          background:#f4f4f4;
        }

        .card-top h3{
          font-size:24px;
          margin-bottom:5px;
        }

        .card-top span{
          color:#6b7280;
          font-size:14px;
        }

        .stats{
          display:grid;
          grid-template-columns:repeat(2,1fr);
          gap:16px;
        }

        .stat-box{
          background:#f7f7f7;
          border-radius:24px;
          padding:24px;
        }

        .stat-box h2{
          font-size:34px;
          margin-bottom:10px;
          color:#111827;
        }

        .stat-box p{
          font-size:14px;
          color:#6b7280;
          line-height:1.6;
        }

        @media(max-width:900px){

          .hero-container{
            grid-template-columns:1fr;
          }

          .hero{
            padding:40px 16px;
          }

          .hero h1{
            font-size:58px;
          }

          .hero p{
            font-size:16px;
          }

          .hero-buttons{
            flex-direction:column;
          }

          .hero-btn{
            width:100%;
            text-align:center;
          }

        }

        `}
      </style>

      <section className="hero">

        <div className="hero-container">

          {/* LEFT */}

          <div>

            <div className="hero-tag">
              🚀 AVAILABLE FOR PROJECTS
            </div>

            <h1>
              Hi, I'm <span>Minesh Rathva</span>
            </h1>

            <p>
              Frontend Developer, UI Designer and App Builder
              creating modern apps, responsive websites and
              realtime gaming platforms with premium UI/UX.
            </p>

            <div className="hero-buttons">

              <a
                href="projects"
                className="hero-btn dark"
              >
                Explore Projects
              </a>

              <a
                href="https://wa.me/917861964761"
                target="_blank"
                className="hero-btn light"
              >
                Contact Me
              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="hero-card">

            <div className="card-top">

              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                alt=""
                className="avatar"
              />

              <div>

                <h3>
                  Minesh Rathva
                </h3>

                <span>
                  React & Flutter Developer
                </span>

              </div>

            </div>

            <div className="stats">

              <div className="stat-box">

                <h2>
                  5+
                </h2>

                <p>
                  Modern UI & App Projects
                </p>

              </div>

              <div className="stat-box">

                <h2>
                  2+
                </h2>

                <p>
                  Years Development Experience
                </p>

              </div>

              <div className="stat-box">

                <h2>
                  24/7
                </h2>

                <p>
                  Active Learning & Building
                </p>

              </div>

              <div className="stat-box">

                <h2>
                  100%
                </h2>

                <p>
                  Responsive Mobile Friendly UI
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default Hero;