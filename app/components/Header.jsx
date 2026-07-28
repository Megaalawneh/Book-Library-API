"use client"
import Mybutton from "./MyButton";
import Grid from "@mui/material/Grid";
import "../globals.css";
export default function Header() {
  return (
    <div>
      <Grid
        container
        spacing={2}
        className="mainGrid"
      >
        <Grid size={8}>
          <h1 className="gridH1">Find Yourself</h1>
        </Grid>
        <Grid
          size={4}
         className="girdT"
        >
          <Mybutton toGo={"/"} nameButton={"Home"} />
          <Mybutton toGo={"/About"} nameButton={"About"} />
          <Mybutton toGo={"/ContactUs"} nameButton={"Contact Us"} />
        </Grid>
      </Grid>
    </div>
  );
}
