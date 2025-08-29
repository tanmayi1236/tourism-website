import React from 'react';
import './Goa.css'; // Import the CSS file for styling

function Goa() {
  return (
    <div className="goa-container">
      <h1 className="goa-heading">GOA</h1>
      <div className="goa-content">
        <p>
          <span>Famous for its pristine beaches, hippie vibes, laidback lifestyle, and vibrant parties, Goa is counted among
          the best holiday destinations in India. The union territory is frequented by tourists year-round, especially
          in the winter season when the climate is pleasant, and the entire place comes alive with Christmas and New
          Year celebrations. Goa is definitely one of the top 5 tourist places in India. However, seasoned tourists do
          not shun Goa during summer either. If you are looking for a peaceful and economical holiday, try to visit Goa
          during the offseason when the sun-kissed beaches, flea markets, and other attractions are less crowded.</span>
        </p>
        <img
          src="https://www.fabhotels.com/blog/wp-content/uploads/2019/01/Goa-768x499.jpg"
          alt="Goa"
          className="goa-image"
        />
      </div>
      <div className="goa-info">
        <h3>
          <b>Best Time to Visit:</b> <span>November to February</span>
        </h3>
        <h3>
          <b>Ideal Duration:</b> <span>4-5 days</span>
        </h3>
        <h3>
          <b>Places to Visit in Goa:</b>{' '}
          <span>
            Palolem Beach, Dudhsagar Falls, Basilica of Bom Jesus, Aguada Fort, Baga Beach, Anjuna Beach, Calangute
            Beach, Shree Mangesha Temple, Immaculate Conception Church
          </span>
        </h3>
        <h3>
          <b>Things to Do in Goa:</b>{' '}
          <span>
            Beach hopping, water sports, shopping at flea markets, visiting Portuguese-style churches, enjoying the
            nightlife, tasting authentic Goan cuisine
          </span>
        </h3>
        <h3>
          <b>How to Reach</b>
        </h3>
        <h4>Nearest Airport: Dabolim International Airport</h4>
        <h4>Nearest Train Station: Vasco-Da-Gama Railway Station (North Goa); Madgaon Junction (South Goa)</h4>
        <h3>
          <b>Places to Stay:</b> <span>Hotels in Calangute, Stays near Candolim, Hotels near Vagator</span>
        </h3>
        <h3>
          <b>Rating:</b> <span>4.0</span>
        </h3>
      </div>
    </div>
  );
}

export default Goa;
