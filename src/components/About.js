import React from 'react';
import { BrowserRouter as Router, Route, Link } from 'react-router-dom';
import Goa from './Goa';
import Agra from './Agra';
import Delhi from './Delhi';
import Ooty from './Ooty';
import Rajasthan from './Rajasthan';
import Shimla from './Shimla';
import Munnar from './Munnar';
import Manali from './Manali'; // Corrected import
import './About.css'; // Import the CSS file

import { useHistory } from 'react-router-dom';
function About() {
  const history = useHistory();
  const handleGoa = () => {
    history.push('/Goa');
  };
  const handleAgra = () => {
    history.push('/Agra');
  };
  const handleDelhi = () => {
    history.push('/Delhi');
  };
  const handleOoty = () => {
    history.push('/Ooty');
  };
  const handleRajasthan = () => {
    history.push('/Rajasthan');
  };
  const handleShimla = () => {
    history.push('/Shimla');
  };
  const handleMunnar = () => {
    history.push('/Munnar');
  };
  const handleManali = () => {
    history.push('/Manali');
  };
  return (
    <Router>
      <div>
        <table align="center">
          <tr>
            <td>
              
                <img src="/images/goa.jpg" onClick={handleGoa} alt="Goa" height="200" width="300" />
                <p className="place-name"><i><b>Goa</b></i></p>
              
            </td>
            <td>
              
                <img src="/images/Agra.jpg" alt="Agra" onClick={handleAgra}height="200" width="300" />
                <p className="place-name"><i><b>Agra</b></i></p>
             
            </td>
            <td>
              
                <img src="/images/Delhi.jpg" alt="Delhi" onClick={handleDelhi}height="200" width="300" />
                <p className="place-name"><i><b>Delhi</b></i></p>
              
            </td>
            <td>
              
                <img src="/images/Ooty.jpg" alt="Ooty" onClick={handleOoty}height="200" width="300" />
                <p className="place-name"><i><b>Ooty</b></i></p>
              
            </td>
          </tr>
        </table><br/><br/>
        <table align="center">
          <tr>
            <td>
              
                <img src="/images/Rajasthan.jpg" alt="Rajasthan" onClick={handleRajasthan} height="200" width="300"  />
                <p className="place-name"><i><b>Rajasthan</b></i></p>
              
            </td>
            <td>
              
                <img src="/images/Shimla.jpg" alt="Shimla" onClick={handleShimla} height="200" width="300" />
                <p className="place-name"><i><b>Shimla</b></i></p>
             
            </td>
            <td>
              
                <img src="/images/Munnar.jpg" alt="Munnar" onClick={handleMunnar} height="200" width="300" />
                <p className="place-name"><i><b>Munnar</b></i></p>
              
            </td>
            <td>
              
                <img src="/images/Manali.jpg" alt="Manali" onClick={handleManali} height="200" width="300" />
                <p className="place-name"><i><b>Manali</b></i></p>
              
            </td>
          </tr>
        </table>
        <nav className="navbar">
          {/* Your navbar links */}
        </nav>
        <section className="backpack">
          <Route path="/Goa" component={Goa} />
          <Route path="/Agra" component={Agra} />
          <Route path="/Delhi" component={Delhi} />
          <Route path="/Ooty" component={Ooty} />
          <Route path="/Rajasthan" component={Rajasthan} />
          <Route path="/Shimla" component={Shimla} />
          <Route path="/Munnar" component={Munnar} />
          <Route path="/Manali" component={Manali} />
          {/* Add routes for other locations */}
        </section>
      </div>
    </Router>
  );
}

export default About;
