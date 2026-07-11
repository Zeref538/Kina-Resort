import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CurrencyProvider } from './context/Currency.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import Home from './pages/Home.jsx';
import Suites from './pages/Suites.jsx';
import Gallery from './pages/Gallery.jsx';
import Events from './pages/Events.jsx';
import Guests from './pages/Guests.jsx';
import Booking from './pages/Booking.jsx';
import Lookup from './pages/Lookup.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  return (
    <CurrencyProvider>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/suites" element={<Suites />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/events" element={<Events />} />
        <Route path="/guests" element={<Guests />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/lookup" element={<Lookup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ChatWidget />
    </CurrencyProvider>
  );
}
