import React from 'react';
import './Shimla.css'; // Import the CSS file for Shimla-specific styling

function Shimla() {
  return (
    <div className="shimla-container">
      <h1 className="shimla-heading">
        <b>SHIMLA</b>
      </h1>
      <div className="shimla-content">
        <p>
          Located in Himachal Pradesh at a height of 2276 metres above sea level, Shimla has been attracting honeymooners and families for decades. This hill station was the summer capital of British India, and so, the stunning colonial architecture and old-world charm here are unmissable. Shimla mesmerises nature lovers as well with its snow-covered mountains, rolling valleys, and beautiful lakes. It is also home to a UNESCO World Heritage Site – Kalka-Shimla train route, which offers dramatic views of the surrounding hills and villages. You can also enjoy adventurous activities and relish local delicacies in the cosy restaurants, cafes and hotels in Shimla.
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2019/04/Shimla1.jpg"
          style={{ height: '370px', width: '600px' }}
          alt="Shimla"
        />
      </div>
      <div className="shimla-info">
        <h3 className="shimla-subheading">Best Time to Visit:</h3>
        <span className="shimla-info-detail">March to June</span>
        <h3 className="shimla-subheading">Ideal Duration:</h3>
        <span className="shimla-info-detail">3-4 days</span>
        <h3 className="shimla-subheading">Places to Visit in Shimla:</h3>
        <span className="shimla-info-detail">
          Mall Road, Kufri, Green Valley, Jakhu Temple, Chail, The Ridge, Shimla Christ Church, Narkanda, Himalayan Bird Park, Annandale, Himachal State Museum, Theog, Kali Bari Temple
        </span>
        <h3 className="shimla-subheading">Things to Do in Shimla:</h3>
        <span className="shimla-info-detail">
          Tasting mouth-watering foods and cocktails at Café Shimla Point, riding the toy train, skiing, trekking, horse riding
        </span>
        <h3 className="shimla-subheading">How to Reach</h3>
        <span className="shimla-info-detail">
          Nearest Airport: Shimla’s Jubbarhatti Airport; Chandigarh International Airport
        </span>
        <span className="shimla-info-detail">
          Nearest Train Station: Kalka Railway Station; Chandigarh Railway Station
        </span>
        <h3 className="shimla-subheading">Places to Stay:</h3>
        <span className="shimla-info-detail">Hotels in Jaipur, Stays in Udaipur</span>
        <h3 className="shimla-subheading">Rating:</h3>
        <span className="shimla-info-detail">4.0</span>
      </div>
    </div>
  );
}

export default Shimla;
