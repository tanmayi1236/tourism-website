import React from 'react';
import './Munnar.css'; // Import the CSS file for Munnar-specific styling

function Munnar() {
  return (
    <div className="munnar-container">
      <h1 className="munnar-heading">MUNNAR</h1>
      <div className="munnar-content">
        <p>
          Nestled in the Western Ghats in the state of Kerala, Munnar is counted among the most serene and beautiful places to visit in India. The hill station boasts impeccable natural beauty in the form of rolling hills, scenic valleys, virgin forests, waterfalls, streams, national parks, tea and spice plantations and winding walkways. However, it is the unmissable colonial charm of Munnar that attracts many tourists time and again. The hill station was a popular holiday destination for the British and you can see many churches, English colonial bungalows and cottages and other structures here.
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2019/09/Munnar-Kerala.jpg"
          style={{ height: '370px', width: '600px' }}
          alt="Munnar"
        />
      </div>
      <div className="munnar-info">
        <h3 className="munnar-subheading">Best Time to Visit:</h3>
        <span className="munnar-info-text">September to March</span>
        <h3 className="munnar-subheading">Ideal Duration:</h3>
        <span className="munnar-info-text">3-4 days</span>
        <h3 className="munnar-subheading">Places to Visit in Munnar:</h3>
        <span className="munnar-info-text">
          Echo Point, Top Station, Atukkad Waterfalls, Eravikulam National Park, Tata Tea Museum, Pallivasal Falls, Chinnar Wildlife Sanctuary, Rose Garden, Kolukkumalai Tea Estate
        </span>
        <h3 className="munnar-subheading">Things to Do in Munnar:</h3>
        <span className="munnar-info-text">
          Speed boating and horse riding at Mattupetty Dam, enjoying boat rides at Kundala Dam and Lake, visiting tea plantations, enjoying fun rides at Wonder Valley Adventure and Amusement Park, rock climbing, trekking and rappelling
        </span>
        <h3 className="munnar-subheading">How to Reach</h3>
        <span className="munnar-info-text">
          Nearest Airport: Cochin International Airport
        </span>
        <span className="munnar-info-text">
          Nearest Train Station: Aluva Railway Station
        </span>
        <h3 className="munnar-subheading">Places to Stay:</h3>
        <span className="munnar-info-text">Hotels in Munnar</span>
        <h3 className="munnar-subheading">Rating:</h3>
        <span className="munnar-info-text">4.0</span>
      </div>
    </div>
  );
}

export default Munnar;
