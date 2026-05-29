function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Firebase",
    "Node.js",
    "UI/UX Design",
    "Responsive Design",
    "Git & GitHub",
    "REST API"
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

        .skills-page{
          width:100%;
          min-height:100vh;
          padding:60px 20px;
        }

        .container{
          width:100%;
          max-width:1200px;
          margin:auto;
        }

        .heading{
          font-size:clamp(42px,7vw,80px);
          font-weight:900;
          color:#111827;
          margin-bottom:20px;
          letter-spacing:-3px;
        }

        .subheading{
          color:#6b7280;
          font-size:18px;
          line-height:1.8;
          max-width:700px;
          margin-bottom:50px;
        }

        .skills-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:22px;
        }

        .skill-card{
          background:white;
          border:1px solid #ececec;
          border-radius:28px;
          padding:28px;
          transition:0.35s;
          box-shadow:0 10px 30px rgba(0,0,0,0.04);
        }

        .skill-card:hover{
          transform:translateY(-6px);
          box-shadow:0 18px 45px rgba(0,0,0,0.08);
        }

        .skill-icon{
          width:65px;
          height:65px;
          border-radius:18px;
          background:#f3f4f6;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:28px;
          margin-bottom:20px;
        }

        .skill-name{
          font-size:22px;
          font-weight:800;
          color:#111827;
          margin-bottom:10px;
        }

        .skill-desc{
          color:#6b7280;
          line-height:1.8;
          font-size:14px;
        }

        @media(max-width:768px){

          .skills-page{
            padding:35px 14px;
          }

          .heading{
            font-size:52px;
          }

          .subheading{
            font-size:16px;
            margin-bottom:35px;
          }

          .skill-card{
            padding:22px;
            border-radius:22px;
          }

        }

        `}
      </style>

      <div className="skills-page">

        <div className="container">

          <h1 className="heading">
            Skills
          </h1>

          <p className="subheading">
            Technologies and tools I use to build
            modern applications, responsive websites
            and realtime systems.
          </p>

          <div className="skills-grid">

            {skills.map((skill, index) => (

              <div
                className="skill-card"
                key={index}
              >

                <div className="skill-icon">
                  ⚡
                </div>

                <div className="skill-name">
                  {skill}
                </div>

                <div className="skill-desc">
                  Experience building modern and
                  scalable applications using {skill}.
                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </>
  )
}

export default Skills;