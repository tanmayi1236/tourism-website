import React from 'react';
import './Rajasthan.css'; // Import the CSS file for Rajasthan-specific styling

function Rajasthan() {
  return (
    <div className="rajasthan-container">
      <h1 className="rajasthan-heading">RAJASTHAN</h1>
      <div className="rajasthan-content">
        <p className="rajasthan-paragraph">
          The land of kings, Rajasthan is a vibrant state that attracts history
          buffs, architecture lovers, wildlife enthusiasts, and foodies alike.
          It lies in the northwestern part of India and boasts an impressive
          amalgamation of natural beauty and manmade structures. From beautiful
          lakes, vast deserts, and rich wildlife to magnificent palaces, forts,
          and temples, the city has so many things for a wonderful vacation.
          What’s more, a road trip here takes you through several small and
          beautiful villages showcasing rich Rajasthani culture and traditions.
          Rajasthan is one of the best tourist places in India that you can visit
          again and again.
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2022/08/udaipur-ga6606f8a6_1280-1-768x499.jpg"
          className="rajasthan-image"
          alt="Rajasthan"
        />
      </div>
      <div className="rajasthan-info">
        <h3 className="rajasthan-subheading">Best Time to Visit:</h3>
        <span className="rajasthan-detail">November to February</span>
        <h3 className="rajasthan-subheading">Ideal Duration:</h3>
        <span className="rajasthan-detail">6-7 days</span>
        <h3 className="rajasthan-subheading">Places to Visit in Rajasthan:</h3>
        <span className="rajasthan-detail">
          Jaipur, Udaipur, Jaisalmer, Jodhpur, Bikaner, Mount Abu, Chittorgarh,
          Ranthambore National Park, Sariska Tiger Reserve, Keoladeo National
          Park
        </span>
        <h3 className="rajasthan-subheading">Things to Do in Rajasthan:</h3>
        <span className="rajasthan-detail">
          Exploring forts and palaces, paying respect at temples, enjoying folk
          dance and music festivals like Bikaner Camel Festival, Pushkar Fair,
          Gangaur Festival, Elephant Festival and Teej, visiting wildlife parks,
          gorging on delectable Rajasthani dishes, shopping
        </span>
        <h3 className="rajasthan-subheading">How to Reach:</h3>
        <span className="rajasthan-detail">
          Nearest Airport: Jaipur International Airport, Maharana Pratap Airport,
          Jodhpur Airport, Jaisalmer Airport
        </span>
        <span className="rajasthan-detail">
          Nearest Train Station: Railway stations at Jaipur, Udaipur, Ajmer, Alwar,
          Bharatpur, Jaisalmer, Jodhpur, Kota, Nagaur, Sikar, Bikaner, etc
        </span>
        <h3 className="rajasthan-subheading">Places to Stay:</h3>
        <span className="rajasthan-detail">Hotels in Jaipur, Stays in Udaipur</span>
        <h3 className="rajasthan-subheading">Rating:</h3>
        <span className="rajasthan-detail">4.0</span>
      </div>
    </div>
  );
}

export default Rajasthan;
