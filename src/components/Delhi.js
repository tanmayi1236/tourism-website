import React from 'react';
import './Delhi.css'; // Import the CSS file for city-specific styling

function Delhi() {
  return (
    <div className="city-container">
      <h1 className="city-heading">NEW DELHI</h1>
      <div className="city-content">
        <p className="city-paragraph">
          New Delhi, the national capital of India, is one of the most cliched yet popular tourist destinations in the country.
          The state has so much to offer that visiting it once or twice is not enough.
          Delhi is dotted with iconic Mughal monuments, temples, heritage sites, performing arts venues, colourful bazaars,
          shopping malls, planetariums, museums, and restaurants, so there is something for everyone here.
          Chandni Chowk, the oldest and busiest market in the country, is in Delhi.
          The city also houses many places of political importance, like Rashtrapati Bhawan, Parliament of India, and India Gate.
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2018/09/Places-to-visit-in-Delhi-at-night-with-Family.jpg"
          alt="Delhi"
          className="city-image"
        />
      </div>
      <div className="city-info">
        <h3 className="city-subheading">Best Time to Visit:</h3>
        <span>October to March</span>
        <h3 className="city-subheading">Ideal Duration:</h3>
        <span>3-4 days</span>
        <h3 className="city-subheading">Best Places to visit in Delhi:</h3>
        <span>
          Red Fort, Humayun’s Tomb, Qutub Minar, Lotus Temple, Akshardham Temple,
          Purana Qila, Jantar Mantar, Gurudwara Bangla Sahib Ji, Nehru Park, Janpath Market
        </span>
        <h3 className="city-subheading">Things to Do in Delhi:</h3>
        <span>
          Explore Connaught Place, Sarojini Nagar Market and Hauz Khas Village,
          enjoy delicacies at Parathe Wali Gali, shop for handicrafts, souvenirs, antiques and more at Dilli Haat,
          experience Delhi’s nightlife, take a HoHo bus tour
        </span>
        <h3 className="city-subheading">How to Reach:</h3>
        <span>Indira Gandhi International Airport, New Delhi Railway Station</span>
        <h3 className="city-subheading">Rating:</h3>
        <span>4.5</span>
      </div>
    </div>
  );
}

export default Delhi;
