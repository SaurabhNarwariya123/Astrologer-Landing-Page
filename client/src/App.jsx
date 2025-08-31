import React from "react";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Offer from "./components/Offer";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      <main>
        <Hero />
        <Stats />
        <Services />
        <Testimonials />
        <Offer />
      </main>
    </div>
  );
}
