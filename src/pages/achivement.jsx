import img1 from "../assets/certificates/IBMDesign20260518-31-ulf4af_page-0001.jpg";
import img2 from "../assets/certificates/IBMDesign20260518-32-sf7lpi_page-0001.jpg";
import img3 from "../assets/certificates/IBMDesign20260518-32-bkjtc2_page-0001.jpg";

function Achievements() {

const achievements = [
  {
    image: img1,
    title: "Explorations into Mindfulness",
    issuer: "IBM SkillsBuild",
    year: "2025",
    verify:
      "https://www.credly.com/badges/bda3b32a-3f28-4ca1-baff-0403e047ca6d"
  },

  {
    image: img2,
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    year: "2025",
    verify:
      "https://www.credly.com/badges/9502582b-2e75-4fa9-b3b3-a0a1be2c5c5b"
  },

  {
    image: img3,
    title: "Information Technology Fundamentals",
    issuer: "IBM SkillsBuild",
    year: "2025",
    verify:
      "https://www.credly.com/badges/2f124931-0cf7-496b-9b7a-0479237e855c"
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

        .achievement-section{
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

        .achievement-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
          gap:24px;
        }

        .achievement-card{
          background:white;
          border:1px solid #ececec;
          border-radius:32px;
          overflow:hidden;
          transition:0.35s;
          box-shadow:0 10px 35px rgba(0,0,0,0.04);
        }

        .achievement-card:hover{
          transform:translateY(-8px);
          box-shadow:0 20px 45px rgba(0,0,0,0.08);
        }

        .achievement-image{
          width:100%;
          height:auto;
          max-height:420px;
          object-fit:contain;
          background:#fff;
          padding:12px;
        }

        .achievement-content{
          padding:28px;
        }

        .achievement-year{
          display:inline-block;
          background:#eef2ff;
          color:#4f46e5;
          padding:8px 14px;
          border-radius:999px;
          font-size:13px;
          font-weight:700;
          margin-bottom:18px;
        }

        .achievement-card h3{
          font-size:28px;
          color:#111827;
          margin-bottom:12px;
          line-height:1.2;
        }

        .achievement-card p{
          color:#6b7280;
          line-height:1.8;
          font-size:15px;
          margin-bottom:20px;
        }

        .verify-btn{
          display:inline-flex;
          align-items:center;
          gap:10px;
          text-decoration:none;
          background:#111827;
          color:white;
          padding:14px 18px;
          border-radius:16px;
          font-size:14px;
          font-weight:700;
          transition:0.3s;
        }

        .verify-btn:hover{
          background:#4f46e5;
          transform:translateY(-2px);
        }

        @media(max-width:768px){

          .achievement-section{
            padding:50px 14px;
          }

          .heading{
            font-size:54px;
            margin-bottom:35px;
          }

          .achievement-card{
            border-radius:24px;
          }

          .achievement-image{
            max-height:300px;
          }

          .achievement-content{
            padding:22px;
          }

          .achievement-card h3{
            font-size:24px;
          }

        }

        `}
      </style>

      <section className="achievement-section">

        <div className="container">

          <div className="tag">
            CERTIFICATES
          </div>

          <h2 className="heading">
            My Certifications
          </h2>

          <div className="achievement-grid">

            {achievements.map((item, index) => (

              <div
                className="achievement-card"
                key={index}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  className="achievement-image"
                />

                <div className="achievement-content">

                  <div className="achievement-year">
                    {item.year}
                  </div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    Issued by {item.issuer}
                  </p>

                  <a
                    href={item.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="verify-btn"
                  >
                    ✅ Verify Certificate
                  </a>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
    </>
  )
}

export default Achievements;