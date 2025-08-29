// Manali.js

import React from 'react';
import './Manali.css'; // Import the CSS file for city-specific styling

function Manali() {
  return (
    <div className="manali-container">
      <div className="cont">
        <h1 className="manali-heading">MANALI</h1>
        <p className="manali-paragraph">
          Situated in the Kullu Valley of Himachal Pradesh, Manali draws tourists with its natural beauty and tranquillity.
          The hill station is frequented by travellers from across the country making it one of the highly renowned vacation places
          in India, especially during the summer season when cities reel under the scorching heat. Snow-capped mountains, dense
          forests, riverine valleys, and sparkling streams add to the beauty of the hill station and make it one of the most popular
          holiday destinations in India. Another charming thing about Manali is that it showcases a beautiful blend of rich cultural
          heritage and modernisation. Besides spending time in serenity and soaking in the beauty of the surroundings, you can
          engage in thrilling adventure activities here for a memorable vacation.
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2018/09/Manali.jpg"
          style={{ height: '370px', width: '600px' }}
          alt="Manali"
        />
        <h3 className="manali-subheading">
          <b>Best Time to Visit:</b> <span>October to June</span>
        </h3>
        <h3 className="manali-subheading">
          <b>Ideal Duration:</b> <span>3-4 days</span>
        </h3>
        <h3 className="manali-subheading">
          <b>Places to Visit in Manali:</b> <span>Manu Temple, Hidimba Devi Temple, Museum of Himachal Culture and Folk Art, Jogini Falls, Himalayan Nyinmapa Tibetan Buddhist Temple, Nehru Kund, Mall Road</span>
        </h3>
        <h3 className="manali-subheading">
          <b>Things to Do in Manali:</b> <span>Paragliding, parachuting and horse riding at Solang Valley, mountain biking, skiing and sledge riding at Rohtang Pass, trekking, river rafting, ziplining, zorbing</span>
        </h3>
        <h3 className="manali-subheading">
          <b>How to Reach</b>
        </h3>
        <h4>Nearest Airport: Bhuntar Airport</h4>
        <h4>Nearest Train Station: Joginder Nagar Railway Station</h4>
        <h3 className="manali-subheading">
          <b>Places to Stay:</b> <span>Hotels in Rangri, Stays near Kullu Manali Airport, Hotels in Aleo Looking for couple-friendly accommodation in Manali? Check out our list!</span>
        </h3>
        <h3 className="manali-subheading">
          <b>Rating:</b> <span>4.5</span>
        </h3>
      </div>
    </div>
  );
}

export default Manali;
