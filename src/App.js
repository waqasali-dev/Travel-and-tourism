import './App.css';
import Header from './components/Header';
import Page1 from './components/Page1/page1';



function App() {
  // function scrollToSection(id) {
  //   const el = document.getElementById(id);
  //   if (el) {
  //     el.scrollIntoView({ behavior: 'smooth' });
  //   }
  // }

  return (
    <div>
      <Header />
      <Page1 />
    </div>
  );
}

export default App;
