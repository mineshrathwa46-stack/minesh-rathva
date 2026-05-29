import { useState } from "react";
function Projects() {

 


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

        .projects-page{
          width:100%;
          min-height:100vh;
          padding:60px 20px;
        }

        .container{
          width:100%;
          max-width:1250px;
          margin:auto;
        }

        .heading{
          font-size:clamp(40px,7vw,80px);
          font-weight:900;
          margin-bottom:50px;
          letter-spacing:-3px;
          color:#111827;
        }

        .projects-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
          gap:26px;
        }

        .project-card{
          background:white;
          border-radius:30px;
          padding:30px;
          border:1px solid #ececec;
          cursor:pointer;
          transition:0.35s;
          box-shadow:0 10px 35px rgba(0,0,0,0.04);
        }

        .project-card:hover{
          transform:translateY(-8px);
          box-shadow:0 18px 45px rgba(0,0,0,0.08);
        }

        .card-top{
          display:flex;
          align-items:center;
          gap:18px;
          margin-bottom:25px;
        }

        .card-logo{
         
        
          width:130px;
          height:130px;
          border-radius:32px;
          object-fit:cover;
          background:#f4f4f4;
          padding:22px;
          border:1px solid #ececec;
          box-shadow:0 10px 30px rgba(0,0,0,0.06);
        
        }

        .card-title h2{
          font-size:30px;
          color:#111827;
          margin-bottom:6px;
        }

        .card-title span{
          color:#6b7280;
          font-size:14px;
          font-weight:600;
        }

        .card-desc{
          color:#4b5563;
          line-height:1.9;
          font-size:15px;
          margin-bottom:28px;
        }

        .card-tags{
          display:flex;
          flex-wrap:wrap;
          gap:10px;
          margin-bottom:28px;
        }

        .tag{
          background:#f3f4f6;
          color:#111827;
          padding:10px 14px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
        }

        .view-btn{
          width:100%;
          border:none;
          background:#111827;
          color:white;
          padding:16px;
          border-radius:18px;
          font-size:15px;
          font-weight:700;
          cursor:pointer;
          transition:0.3s;
        }

        .view-btn:hover{
          opacity:0.92;
        }

        @media(max-width:768px){

          .projects-page{
            padding:30px 14px;
          }

          .heading{
            font-size:48px;
            margin-bottom:35px;
          }

          .project-card{
            padding:22px;
            border-radius:24px;
          }

          .card-logo{
            width:70px;
            height:70px;
            border-radius:18px;
          }

          .card-title h2{
            font-size:24px;
          }

        }

        `}
      </style>

      <div className="projects-page">

        <div className="container">

          <h1 className="heading">
            My Projects
          </h1>

          <div className="projects-grid">

            

           

          </div>

        </div>

      </div>

    </>
  );
}

export default Projects;