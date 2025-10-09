import HomePage from "./Pages/HomePage";
import Navbar from "./Header/Navbar";
import { createTheme, MantineProvider, Divider } from "@mantine/core";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./Footer/Footer";
import Our_work from "./Pages/our_work";
import Services from "./Works/Services";
import Products from "./Works/Products";
import Telecom from "./Products/Telecom";
import AboutPage from "./Pages/AboutPage";
import CareerPage from "./Pages/CareerPage";

function App() {
  return (
    <>
      <MantineProvider>
        <BrowserRouter>
          <div className="relative">
            <Navbar />
            <div className="pt-20">
              {/* <Divider my="md" /> */}
              <Routes>
                <Route path="/home" element={<HomePage />} />
                <Route path="/our-work/*" element={<Our_work />} />
                <Route path="/services" element={<Services />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/telecom" element={<Telecom />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path='/career' element={<CareerPage />} />

                <Route path="*" element={<HomePage />} />
              </Routes>
              <Footer />
            </div>
          </div>
        </BrowserRouter>
      </MantineProvider>
    </>
  );
}

export default App;
