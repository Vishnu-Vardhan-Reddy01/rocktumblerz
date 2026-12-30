import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import './App.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MobileStoryTour from './components/MobileStoryTour';
import MobileBottomBar from './components/MobileBottomBar';

import HomePage from './pages/HomePage';
const PhilosophyPage = lazy(() => import('./pages/PhilosophyPage'));
const MovementPage = lazy(() => import('./pages/MovementPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const DayPage = lazy(() => import('./pages/DayPage'));
const PeoplePage = lazy(() => import('./pages/PeoplePage'));
const CentresPage = lazy(() => import('./pages/CentresPage'));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));

function PageFallback() {
  return <div className="min-h-[60vh] bg-[#FFFFFF]" aria-hidden="true" />;
}

function AnimatedRoutes({ onOpenBooking, onOpenStories }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => {
        const el = document.querySelector(location.hash);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14, scale: 0.992 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.995 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage onOpenBooking={onOpenBooking} onOpenStories={onOpenStories} />} />
            <Route path="/philosophy" element={<PhilosophyPage />} />
            <Route path="/movement" element={<MovementPage />} />
            <Route path="/curriculum" element={<CurriculumPage />} />
            <Route path="/day" element={<DayPage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/centres" element={<CentresPage onOpenBooking={onOpenBooking} />} />
            <Route path="/admissions" element={<AdmissionsPage onOpenBooking={onOpenBooking} />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="*" element={<HomePage onOpenBooking={onOpenBooking} onOpenStories={onOpenStories} />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [storiesKey, setStoriesKey] = useState(0);
  const [selectedCentre, setSelectedCentre] = useState('nanakramguda');

  const handleOpenBooking = (centreId = 'nanakramguda') => {
    setSelectedCentre(centreId);
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
  };

  const handleOpenStories = () => {
    setStoriesKey((k) => k + 1);
    setStoriesOpen(true);
  };

  const handleCloseStories = () => {
    setStoriesOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#55534E] overflow-x-hidden selection:bg-[#F6E7D5] selection:text-[#342213]">
      <Navigation
        onOpenBooking={handleOpenBooking}
        onOpenStories={handleOpenStories}
      />

      <AnimatedRoutes
        onOpenBooking={handleOpenBooking}
        onOpenStories={handleOpenStories}
      />

      <Footer onOpenBooking={handleOpenBooking} />

      <MobileBottomBar
        onOpenStories={handleOpenStories}
        onOpenBooking={handleOpenBooking}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={handleCloseBooking}
        initialCentre={selectedCentre}
      />

      <MobileStoryTour
        key={storiesKey}
        isOpen={storiesOpen}
        onClose={handleCloseStories}
        onOpenBooking={handleOpenBooking}
      />
    </div>
  );
}

export default App;
