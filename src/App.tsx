import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import WhoWeAre from "./pages/WhoWeAre";
import Operations from "./pages/Operations";
import RuiaMineReport from "./pages/RuiaMineReport";
import NyangitiVanadiumReport from "./pages/NyangitiVanadiumReport";
import Sustainability from "./pages/Sustainability";
import Investors from "./pages/Investors";
import Media from "./pages/Media";
import Careers from "./pages/Careers";
import Suppliers from "./pages/Suppliers";
import Community from "./pages/Community";
import Zimbabwe from "./pages/Zimbabwe";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/operations" element={<Operations />} />
        <Route path="/operations/ruia-mine-h1-2026" element={<RuiaMineReport />} />
        <Route path="/operations/nyangiti-vanadium-polymetallic-project" element={<NyangitiVanadiumReport />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/media" element={<Media />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/community" element={<Community />} />
        <Route path="/zimbabwe" element={<Zimbabwe />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
