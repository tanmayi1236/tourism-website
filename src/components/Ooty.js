import React from 'react';
import './Ooty.css'; // Import the CSS file for Ooty-specific styling

function Ooty() {
  return (
    <div className="ooty-container">
      <h1 className="ooty-heading"><b>OOTY</b></h1>
      <p className="ooty-description">
        
          Ooty is one of the most frequented holiday destinations for tourists from Tamil Nadu, Kerala, and Karnataka. Given the fact that the southern part of India gets too hot during the summer season, a trip to Ooty offers the much-needed respite from the heat. This picturesque and serene hill station is also a popular honeymoon destination among couples. Ooty offers stunning views of the Nilgiri Hills and lush green landscapes dotted with alpine woods, clear lakes, emerald green tea estates, and colourful blossoms. The hill station also houses the popular Nilgiri Mountain Railway which was declared a UNESCO World Heritage Site in 2005.
        
      </p>
      <img
        src="https://www.fabhotels.com/blog/wp-content/uploads/2019/09/OOTY.jpg"
        className="ooty-image"
        alt="Ooty"
      />
      <div className="ooty-details">
        <h3><b>Best Time to Visit :</b> </h3><span>October to June</span>
        <h3><b>Ideal Duration :</b></h3> <span>2-3 days</span>
        <h3>
          <b>Best Places to visit in Ooty:</b>
          <br />
          </h3>
          <span>
            Ooty Botanical Gardens, Dolphin’s Nose, Rose Garden, Avalanche Lake, Doddabetta Peak, St Stephan’s Church, Thread Garden, Kalhatti Falls, Annamalai Temple, Kamraj Sagar Lake, Catherine Falls
          </span>
        
        <h3>
          <b>Things to Do in Ooty:</b>
          <br />
          </h3>
          <span>
            Boating, birdwatching, enjoying a picnic and the nature photography at Ooty Lake and Emerald Lake, going on a toy train ride, visiting tea gardens at Kotagiri, trekking
          </span>
       
        <h3><b>How to Reach :</b></h3> <span>Coimbatore International Airport, Udagamandalam Railway Station</span>
        <h3><b>Rating :</b> </h3><span>4.5</span>
      </div>
    </div>
  );
}

export default Ooty;
