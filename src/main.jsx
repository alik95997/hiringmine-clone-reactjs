import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
// import Header from "./App.jsx";
import {
  Header,
  Heading2,
  Hero,
  HeroImage,
  Slider,
  StepBox,
  Heading3,
  Banner,
  Heading4,
  StepBoxAuto,
  AnotherHero,
  Footer,
  Heading1,
} from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <Hero />
    <HeroImage />
    <Heading1 />
    <Slider />
    <Heading2 />
    <StepBox />
    <Heading3 />
    <Banner />
    <Heading4 />
    <StepBoxAuto />
    <AnotherHero />
    <Footer />
  </StrictMode>
);
