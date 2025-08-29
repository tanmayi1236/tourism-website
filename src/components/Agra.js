import React from 'react';
import './Agra.css'; // Import the CSS file for styling

function Agra() {
  return (
    <div className="agra-container">
      <h1 className="agra-heading">AGRA</h1>
      <p className="agra-description">
        Say Agra and the first thing that comes to mind is the magnificent Taj Mahal, one of the Seven Wonders of the World.
        This beautiful city with its rich historical background is situated in Uttar Pradesh, on the banks of River Yamuna.
        It is counted among the top tourist places in India for architecture lovers and history buffs, thanks to many amazing Mughal
        architectural masterpieces that adorn the cityscape. No matter how many times you visit Agra, the charm of the Taj Mahal
        and other monuments will never fail to impress. The city is a treat for shopaholics and foodies as well.
      </p>
      <img
        src="https://www.fabhotels.com/blog/wp-content/uploads/2019/04/Agra1.jpg"
        alt="Agra"
        className="agra-image"
      />
      <h3 className="agra-info"><b>Best Time to Visit:</b> <span>October to March</span></h3>
      <h3 className="agra-info"><b>Ideal Duration:</b> <span>2 days</span></h3>
      <h3 className="agra-info"><b>Places to Visit in Agra:</b> <span>Agra Fort, Jama Masjid, Abkar’s Tomb, Itimad-ud-Daulah’s Tomb, Mehtab Bagh, Gurudwara Guru Ka Taal, Dolphin Water Park, Wildlife Conservation and Care Centre</span></h3>
      <h3 className="agra-info"><b>Things to Do in Agra:</b> <span>Boat ride on Yamuna River, exploring popular monuments, watching the Light and Sound Show at Agra Fort, visiting Fatehpur Sikri, shopping at Kinari Bazaar, Subhash Bazaar and TDI Mall, relishing authentic Mughlai dishes and street foods</span></h3>
      <h3 className="agra-info"><b>How to Reach:</b></h3>
      <h4 className="agra-sub-info">Nearest Airport: Agra Airport; New Delhi’s Indira Gandhi International Airport</h4>
      <h4 className="agra-sub-info">Nearest Train Station: Agra Cantonment Railway Station</h4>
      <h3 className="agra-info"><b>Places to Stay:</b> <span>Hotels near Agra Cantt, Hotels in Tajganj</span></h3>
      <h3 className="agra-info"><b>Rating:</b> <span>5.0</span></h3>
    </div>
  );
}

export default Agra;
