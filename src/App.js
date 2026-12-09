import './App.css';
import OfferedPlans from './components/OfferedPlans';
import Locations from './components/Locations';
import HeroSection from './components/heroSection';

function App() {
  return (
    //required pages are: 
    <div className="App">
      <header className='header newsreader-heading'>
        <div className="headerLogo">
          <div className="logoSymbol">
            T
          </div>Tours & Tides</div>
        <ul className='headerList'>
          <li><a href='#Planned Tours'>Planned Tours</a></li>
          <li><a href='#Locations'>Locations</a></li>
          <li><a href='#Custom Plans'>Custom Plans</a></li>
        </ul>
      </header>
      <HeroSection />
      <OfferedPlans id="Planned Tours" />
      <Locations />
      <footer className="footer">
        <div>
          <p>Tours & Tides</p>
          <p>Copyright © 2026 Tours & Tides</p>
        </div>
        <ul className='footerlist'>
          <li>Planned Tours</li>
          <li>Locations</li>
          <li>Custom Plans</li>
        </ul>
      </footer>
    </div>
  );
}

export default App;
