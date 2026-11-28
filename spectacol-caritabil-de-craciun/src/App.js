import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Preloader from './components/Preloader/Preloader';
import { Artists, Donate, Home, Sponsors, Team, Contact } from './index.js';
import CustomCursor from './hooks/CustomCursor/CustomCursor.jsx';
import { Routes, Route } from 'react-router-dom';
import ScrollTop from './hooks/ScrollTop.jsx';

function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/artists" element={<Artists />} />
      <Route path="/sponsors" element={<Sponsors />} />
      <Route path="/team" element={<Team />} />
      <Route path="/contact" element={<Contact />}/>
      <Route path="/donate" element={<Donate />} />
    </Routes>
  );
}

function App() {
  return (
    <div className="App">
      <Preloader />
      <CustomCursor />
      <Navbar />
      <ScrollTop>
        <AppContent />
      </ScrollTop>
      <Footer />
    </div>
  );
}

export default App;
