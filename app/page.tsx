"use client";
import Header from "./components/Header";
import Grid from "@mui/material/Grid";
import CustomizedRadiosLanguages from "./components/CustomizedRadiosLanguages";
import CustomizedRadiosSort from "./components/CustomizedRadiosSort";
import BookMedia from "./components/bookMedia";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import CircularProgress from "@mui/material/CircularProgress";

type Book = {
  id: number;
  title: string;
  summaries: string[];
  formats: {
    "image/jpeg"?: string;
  };
};

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [language, SetLanguage] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const loading = <CircularProgress aria-label="Loading…" />;
  useEffect(() => {
    async function fetchData() {
      try {
        const url = new URL("https://gutendex.com/books");

        if (language) url.searchParams.set("languages", language);
        if (sort) url.searchParams.set("sort", sort);
        if (search) url.searchParams.set("search", search);

        const res = await fetch(url.toString());
        const data = await res.json();

        setBooks(data.results || []);
      } catch (error) {
        console.log(error);
      }
    }

    fetchData();
  }, [language, sort, search]);
  const Mybooks = books.map((b) => {
    return (
      <Grid key={b.id} size={{ xs: 12, sm: 6, md: 4 }}>
        <Link
          href={`${b.id}`}
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <Suspense fallback={loading}>
        
            <BookMedia
              name={b.title}
              summaries={b.summaries}
              img={b.formats["image/jpeg"]}
            />
          </Suspense>
        </Link>
      </Grid>
    );
  });

  return (
    <div>
      <Header />
      <div>
        <Grid container spacing={2} sx={{ padding: "10px" }}>
          <Grid size={10} sx={{ height: "85vh", overflowY: "auto" }}>
            <Grid container spacing={2}>
              {Mybooks}
            </Grid>
          </Grid>
          <Grid
            size={2}
            className="gridSide"
            sx={{
              padding: "15px",
              height: "fit-content",
              borderRadius: "10px",
            }}
          >
            <label>Search Bar nice</label>
            <input
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                margin: "10px",
                display: "block",
              }}
            />
            <CustomizedRadiosLanguages SetLanguage={SetLanguage} />
            <CustomizedRadiosSort setSort={setSort} />
          </Grid>
        </Grid>
      </div>
    </div>
  );
}
