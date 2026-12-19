
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Layout/Header/Header";
import Footer from "./Components/Layout/Footer/Footer";


import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
