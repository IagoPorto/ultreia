import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import { MouseFollower } from "./components/MouseFollower";
import Carousel from "./components/Carousel";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Carousel />
              <Body />
            </>
          }
        />
        <Route path="/about-us" element={<AboutUs />} />
      </Routes>
      <MouseFollower />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
