import React from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Goa from './components/Goa';
import Agra from './components/Agra';
import Delhi from './components/Delhi';
import Ooty from './components/Ooty';
import Rajasthan from './components/Rajasthan';
import Shimla from './components/Shimla';
import Munnar from './components/Munnar';
import Manali from './components/Manali';
import './App.css';

function App() {
  return (
    <Router>
      <div>
       <nav className="nav1">
        <img src=""/>
       </nav>
      </div>
      <div className="App">
        <nav className="navbar">
          <ul>
            <li><Link to="/"><b>Home</b></Link></li>
            <li><Link to="/about"><b>Travel Spots</b></Link></li>
            
            <li><Link to="/contact"><b>Contact</b></Link></li>
            
          </ul>
        </nav>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/Goa" component={Goa} />
          <Route path="/Agra" component={Agra} />
          <Route path="/Delhi" component={Delhi} />
          <Route path="/Ooty" component={Ooty} />
          <Route path="/Rajasthan" component={Rajasthan} />
          <Route path="/Shimla" component={Shimla} />
          <Route path="/Munnar" component={Munnar} />
          <Route path="/Manali" component={Manali} />
          
        </Switch>
      </div>
      <div className="f">
     <footer>
      <p>&copy; 2024 Tourism Website. All rights reserved.</p>
      <p>Conatct Us:</p>
    </footer>
   </div>
    </Router>
  );
}

export default App;
