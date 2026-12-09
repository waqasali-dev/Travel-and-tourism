import './App.css';
import OfferedPlans from './components/OfferedPlans';
import Locations from './components/Locations';

function App() {
  return (
    //required pages are: 
    <div className="App">
      <header className='header'>
        <ul className='headerList'>
          <li>Home</li>
          <li>Plans</li>
          <li>Locations</li>
          <li>About</li>
        </ul>
      </header>
      <OfferedPlans />
      <Locations />
    </div>
  );
}

export default App;
