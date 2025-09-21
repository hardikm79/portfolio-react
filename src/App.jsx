import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Serve from "./components/Serve/Serve";
import Working from "./components/Working/Working";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Serve />
      <Working />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
