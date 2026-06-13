import React from "react";
import "./styles.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Us from "./components/Us";
import Where from "./components/Where";
import Gifts from "./components/Gifts";
import Date from "./components/Date";
import DressCode from "./components/DressCode";
import Rsvp from "./components/Rsvp";
import Footer from "./components/Footer";
import FootMessage from "./components/FootMessage";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Sidebar></Sidebar>
      <Home></Home>
      <Us></Us>
      <Where></Where>
      <Date></Date>
      <Gifts></Gifts>
      <DressCode></DressCode>
      <Rsvp></Rsvp>
      <FootMessage></FootMessage>
      <Footer></Footer>
    </>
  );
}

export default App;
