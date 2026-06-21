import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Wrapped from './pages/Wrapped';
import MemoryWall from './pages/MemoryWall';
import Library from './pages/Library';
import InteractiveMap from './pages/InteractiveMap';
import AIAssistant from './pages/AIAssistant';
import SubmitKnowledge from './pages/SubmitKnowledge';
import Volunteer from './pages/Volunteer';
import Events from './pages/Events';

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/wrapped" element={<Wrapped />} />
            <Route path="/memory-wall" element={<MemoryWall />} />
            <Route path="/library" element={<Library />} />
            <Route path="/map" element={<InteractiveMap />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/submit" element={<SubmitKnowledge />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/events" element={<Events />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
