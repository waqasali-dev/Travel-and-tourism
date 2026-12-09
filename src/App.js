import './App.css';
import OfferedPlans from './components/Page1/OfferedPlans';
import Locations from './components/Page1/Locations';
import HeroSection from './components/Page1/heroSection';



function App() {
  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    //required pages are: 
    <div className="App">
      <header className='header newsreader-heading'>
        <div className="headerLogo">
          <div className="logoSymbol">
            T
          </div>Tours & Tides</div>
        <ul className='headerList'>
          <li onClick={() => scrollToSection("Planned")}>Planned Tours</li>
          <li onClick={() => scrollToSection("Locations")}>Locations</li>
          <li>Custom Plans</li>
        </ul>
      </header>
      <HeroSection props={{ scrollIntoView: scrollToSection }} />
      <div id="Planned">
        <OfferedPlans />
      </div>
      <div id="Locations">
        <Locations />
      </div>

      <footer className="footer">
        <div>
          <p>Tours & Tides</p>
          <p>Copyright © 2026 Tours & Tides</p>
        </div>
        <ul className='footerlist'>
          <li onClick={() => scrollToSection("Planned")}>Planned Tours</li>
          <li onClick={() => scrollToSection("Locations")}>Locations</li>
          <li>Custom Plans</li>
        </ul>
      </footer>
    </div>
  );
}

export default App;
