import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
import Envelope from "./components/Envelope";
import HeartScene from "./components/HeartScene";
import HeroSection from "./components/HeroSection";
import MusicPlayer from "./components/MusicPlayer";
import YesPage from "./pages/YesPage";
// Home Page
function HomePage() {
  return (
    <>
      <HeartScene />
      <HeroSection />
      <Envelope />
    </>
  );
}
function App() {
  const Router = import.meta.env.BASE_URL === '/' ? BrowserRouter : HashRouter;
  return (
    <Router>
      {/* Music Player outside routes - stays on all pages*/}
      <MusicPlayer />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/yes" element={<YesPage />} />
        {/* More pages to be added here soon */}
      </Routes>
    </Router>
  );
}

export default App;
