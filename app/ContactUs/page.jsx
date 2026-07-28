export default function ContactUs() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "rgb(109,167,218)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        margin:"10px"
      }}
    >
      <div
        style={{
          background: "white",
          width: "400px",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(53,114,165,0.25)",
        }}
      >
        <h1
          style={{
            color: "rgb(38,91,140)",
            marginBottom: "30px",
          }}
        >
          📩 Contact Me
        </h1>


        <div
          style={{
            marginBottom: "20px",
            fontSize: "18px",
          }}
        >
          <p>📧 Email</p>
          <a
            href="mailto:momoalawneh4@gmail.com"
            style={{
              color: "rgb(53,114,165)",
              textDecoration: "none",
            }}
          >
            momoalawneh4@gmail.com
          </a>
        </div>


        <div
          style={{
            marginBottom: "20px",
            fontSize: "18px",
          }}
        >
          <p>📱 Phone</p>
          <span
            style={{
              color: "rgb(38,91,140)",
            }}
          >
            0772881522
          </span>
        </div>


        <div
          style={{
            marginTop: "25px",
          }}
        >
          <a
            href="https://www.linkedin.com/in/motasm-alawneh-85801b21b/?skipRedirect=true"
            target="_blank"
            style={{
              display: "inline-block",
              background: "rgb(53,114,165)",
              color: "white",
              padding: "12px 25px",
              borderRadius: "25px",
              textDecoration: "none",
            }}
          >
            LinkedIn Profile
          </a>
        </div>

      </div>
    </div>
  );
}