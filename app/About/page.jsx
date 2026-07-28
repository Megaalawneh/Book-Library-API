export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "rgb(109,167,218)",
        margin:"10px"
      }}
    >
   
      <section
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "50px",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            marginBottom: "15px",
          }}
        >
          Motasm Alawneh
        </h1>

        <h2
          style={{
            fontWeight: "400",
            fontSize: "22px",
          }}
        >
          Software Engineer | Full Stack Web Developer
        </h2>

        <p
          style={{
            fontSize: "18px",
            maxWidth: "800px",
            margin: "20px auto",
          }}
        >
          React.js & Node.js Developer | RPA Developer | IT Support Specialist
          <br />
          Building scalable web applications and providing reliable technical
          solutions.
        </p>
      </section>


    
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          maxWidth: "900px",
          margin: "auto",
          boxShadow: "0 10px 25px rgba(53,114,165,0.25)",
        }}
      >
        <h2
          style={{
            color: "rgb(38,91,140)",
          }}
        >
          📚 About Book Library
        </h2>

        <p>
          Welcome to Book Library, a modern web application where users can
          explore thousands of books from Project Gutenberg.
        </p>

        <p>
          The application allows users to search books, filter them by
          language, and sort them based on popularity or ID.
        </p>

        <p>
          All book information is provided by the Gutendex API, which provides
          access to Project Gutenbergs large collection of free books.
        </p>


    
        <h2
          style={{
            color: "rgb(38,91,140)",
            marginTop: "30px",
          }}
        >
          🚀 Features
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: "15px",
          }}
        >
          {[
            "🔎 Search books by title or author",
            "🌍 Filter by language",
            "⭐ Sort by popularity",
            "📖 View covers and summaries",
          ].map((item) => (
            <div
              key={item}
              style={{
                background: "rgb(240,246,255)",
                padding: "15px",
                borderRadius: "12px",
                color: "rgb(38,91,140)",
              }}
            >
              {item}
            </div>
          ))}
        </div>


        {/* Technology */}
        <h2
          style={{
            color: "rgb(38,91,140)",
            marginTop: "30px",
          }}
        >
          💻 Technology Stack
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {[
            "Next.js",
            "React",
            "TypeScript",
            "Material UI",
            "Gutendex API",
          ].map((tech) => (
            <span
              key={tech}
              style={{
                background: "rgb(53,114,165)",
                color: "white",
                padding: "10px 18px",
                borderRadius: "20px",
                fontSize: "15px",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
}