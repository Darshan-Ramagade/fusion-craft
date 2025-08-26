// App.jsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import OverlayDemo from './components/OverlayDemo.jsx';
import Services from './pages/Services.jsx'; // ⬅️ import the page
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Footer from './components/Footer';
import Blog from './pages/Blog.jsx';
import BookOnline from './pages/BookOnline.jsx';
import Portfolio from './pages/Portfolio.jsx';


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <OverlayDemo />
            <div className="content">
              <h1>Fusion Craft</h1>
            </div>
          </>
        } />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/book-online" element={<BookOnline />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
      <Footer />
    </>
  );
}
  
export default App;
