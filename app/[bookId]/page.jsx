export default async function BookDetails({ params }) {
  const { bookId } = await params;
  let book = null;

  try {
    const res = await fetch(`https://gutendex.com/books?ids=${bookId}`, {
      cache: "no-store",
    });
    const { results } = await res.json();

    book = results?.[0] ?? null;
    console.log(book);
  } catch (error) {
    console.error(error);
  }

  if (!book) {
    return (
      <div style={{ padding: 40, fontFamily: "Georgia, serif" }}>
        <h2>Book not found</h2>
        <p>The requested book could not be loaded.</p>
      </div>
    );
  }
  const show = book.formats;
  const mega = Object.entries(show).find(([key]) => {
    return (
      key.includes("text/html") ||
      key.includes("text/plain") ||
      key.includes("text/pdf")
    );
  });
  const readingUrl = mega?.[1];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        padding: "40px",
        background: "rgb(244, 241, 234)",
        color: "#333",
        fontFamily: "Georgia, serif",
      }}
    >
      <section
        style={{
          textAlign: "center",
          marginBottom: "40px",
          background: "rgb(109,167,218)",
          padding: "30px",
          borderRadius: "8px",
          color: "white",
          width: "100%",
          maxWidth: "800px",
        }}
      >
        <img
          src={book.formats["image/jpeg"]}
          alt={book.title || "cover"}
          style={{ maxWidth: "200px", borderRadius: 4 }}
        />

        <h1 style={{ marginTop: "20px", fontSize: "28px" }}>{book.title}</h1>
        <p style={{ fontStyle: "italic" }}>
          By {book.authors?.map((a) => a.name).join(",") || "Unknown Author"}{" "}
          {" ||| "}
          Birth Year:
          {book.authors?.map((b) => b.birth_year).join(",") || "Unknown"}
          {" ||| "}
          Death Year:
          {book.authors?.map((b) => b.death_year).join(",") || "Unknown"}
        </p>
        <p style={{ fontStyle: "italic" }}></p>
      </section>

      <div style={{ width: "100%", maxWidth: "800px", textAlign: "center" }}>
        <p style={{ marginBottom: "15px" }}>⬇️ Reading Viewport Below ⬇️</p>
        {readingUrl ? (
          <iframe
            src={readingUrl}
            style={{
              width: "100%",
              height: "700px",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxShadow: "0 0 15px rgba(0,0,0,0.05)",
              background: "#fff",
            }}
          />
        ) : (
          <h2>Book not found</h2>
        )}
      </div>
    </div>
  );
}
