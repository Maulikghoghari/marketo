import './App.css';
import Header from './Components/Header/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './Components/Home/Home';
import 'aos/dist/aos.css';
import Footer from './Components/Footer/Footer';
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import AboutUs from './Components/AboutUs/AboutUs';
import ContectUs from './Components/ContectUs/ContectUs'
import Shop from './Components/Shop/Shop'

function App() {
  return (
    <div className="App">
      <Router>
        <Header/>
        <Routes>

          <Route  path="/" element={<Home />}></Route>

          <Route path="/AboutUs" element={<AboutUs/>} ></Route>

          <Route path="/Contact" element={<ContectUs/>} ></Route>

          <Route path="/Shop" element={<Shop/>} ></Route>


        </Routes>
        <Footer/>
      </Router>
    </div>
  );
}

export default App;
