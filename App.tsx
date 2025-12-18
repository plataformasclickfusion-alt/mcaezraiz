
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Transportation from './pages/Transportation';
import Construction from './pages/Construction';
import Healthcare from './pages/Healthcare';
import Restaurants from './pages/Restaurants';
import About from './pages/About';
import Contact from './pages/Contact';
import HowItWorks from './pages/HowItWorks';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

const App: React.FC = () => {
  useEffect(() => {
    // Cal.com Script Integration
    (function (C, A, L) {
      // @ts-ignore
      let p = function (a, ar) { a.q.push(ar); };
      let d = C.document;
      // @ts-ignore
      C.Cal = C.Cal || function () {
        // @ts-ignore
        let cal = C.Cal;
        let ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = d.createElement("script");
          script.src = A;
          d.head.appendChild(script);
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const namespace = ar[1];
          // @ts-ignore
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
      // @ts-ignore
    })(window, "https://app.cal.com/embed/embed.js", "init");

    // @ts-ignore
    if (window.Cal) {
      // @ts-ignore
      window.Cal("init", "business-financing-consultation", { origin: "https://app.cal.com" });
      // @ts-ignore
      window.Cal.ns["business-financing-consultation"]("ui", {
        "cssVarsPerTheme": {
          "light": { "cal-brand": "#2e4e42" },
          "dark": { "cal-brand": "#a5c63e" }
        },
        "hideEventTypeDetails": false,
        "layout": "month_view"
      });
    }
  }, []);

  return (
    <Router>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/transportation" element={<Transportation />} />
            <Route path="/construction" element={<Construction />} />
            <Route path="/healthcare" element={<Healthcare />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
