import React, { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Intro from "./components/Intro";
import Products from "./components/Products";
import MemoryGame from "./components/MemoryGame";
import Creators from "./components/Creators";
import About from "./components/About";
import FeedbackBand from "./components/FeedbackBand";
import Footer from "./components/Footer";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { err: false };
  }
  static getDerivedStateFromError() {
    return { err: true };
  }
  render() {
    if (this.state.err) {
      return (
        <div className="grid min-h-screen place-items-center bg-cream p-8 text-center">
          <div>
            <p className="font-serif text-3xl font-bold text-cocoa">Something came unstitched.</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-terracotta px-6 py-3 font-bold text-cream"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen overflow-x-clip bg-cream font-sans text-cocoa">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Intro />
          <Products />
          <MemoryGame />
          <Creators />
          <About />
          <FeedbackBand />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
};

export default App;
