"use client"
import Link from "next/link";
export default function Mybutton({toGo,nameButton}){
    return(
        <>
        <Link href={toGo}>
           <button className="myButton">{nameButton}</button>
        </Link>
     
        </>
    )
}