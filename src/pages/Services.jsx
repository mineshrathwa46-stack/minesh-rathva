function Services() {

  const services = [
    {
      icon: "📱",
      title: "App Development",
      desc:
        "Modern Android apps with smooth UI, realtime systems and scalable architecture."
    },

    {
      icon: "🎨",
      title: "UI/UX Design",
      desc:
        "Clean premium interfaces focused on user experience and responsive layouts."
    },

    {
      icon: "🔥",
      title: "Firebase Backend",
      desc:
        "Realtime database, authentication, cloud functions and secure backend systems."
    },
    {
  icon: "🛠️",
  title: "REST API Development",
  desc:
    "Secure REST APIs using Node.js, Express and JWT authentication with scalable backend architecture."
},
    {
      icon: "🗄️",
      title: "SQL Database",
      desc:
        "Structured database systems using MySQL with optimized queries and data handling."
    },

    {
      icon: "🐘",
      title: "PHP Backend",
      desc:
        "Dynamic backend development using PHP with APIs, authentication and admin panels."
    }
  ];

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

        .services-section{
          width:100%;
          padding:80px 20px;
        }

        .container{
          width:100%;
          max-width:1250px;
          margin:auto;
        }

        .tag{
          display:inline-block;
          background:white;
          border:1px solid #ececec;
          padding:10px 16px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
          margin-bottom:24px;
          box-shadow:0 8px 25px rgba(0,0,0,0.04);
        }

        .heading{
          font-size:clamp(42px,7vw,80px);
          line-height:1;
          letter-spacing:-3px;
          font-weight:900;
          color:#111827;
          margin-bottom:50px;
        }

        .services-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:24px;
        }

        .service-card{
          background:white;
          border:1px solid #ececec;
          border-radius:32px;
          padding:34px;
          transition:0.35s;
          box-shadow:0 10px 35px rgba(0,0,0,0.04);
        }

        .service-card:hover{
          transform:translateY(-8px);
          box-shadow:0 20px 45px rgba(0,0,0,0.08);
        }

        .service-icon{
          width:72px;
          height:72px;
          border-radius:22px;
          background:#f3f4f6;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:34px;
          margin-bottom:26px;
        }

        .service-card h3{
          font-size:28px;
          color:#111827;
          margin-bottom:16px;
          line-height:1.2;
        }

        .service-card p{
          color:#6b7280;
          line-height:1.9;
          font-size:15px;
        }

        @media(max-width:768px){

          .services-section{
            padding:50px 14px;
          }

          .heading{
            font-size:54px;
            margin-bottom:35px;
          }

          .service-card{
            padding:24px;
            border-radius:24px;
          }

          .service-card h3{
            font-size:24px;
          }

        }

        `}
      </style>

      <section className="services-section">

        <div className="container">

          <div className="tag">
            SERVICES
          </div>

          <h2 className="heading">
            What I Build
          </h2>

          <div className="services-grid">

            {services.map((service, index) => (

              <div
                className="service-card"
                key={index}
              >

                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>
    </>
  )
}

export default Services;