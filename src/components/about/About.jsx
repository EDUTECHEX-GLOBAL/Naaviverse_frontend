import React, { Fragment } from "react";
import img11 from '../../assets/images/assets/img_24.png';

const About = () => {
  return (  
    <Fragment>
      <div className="fancy-feature-eighteen position-relative pt-200 pb-225 lg-pt-130 md-pt-100 xl-pb-150 lg-pb-100">
        
        {/* TEXT SECTION */}
        <div className="container">
          <div className="row">
            <div className="col-xl-5 col-lg-6 col-md-7 ms-auto">
              <div className="block-style-two" data-aos="fade-left">
                <div className="title-style-three">
                  <div className="sc-title">Age Group 14 to 50+</div>
                  <h2 className="main-title">
                    Target <span>Audience</span> for Naavi
                  </h2>
                </div>

                <p className="pt-20 pb-25 lg-pb-20">
                  AI technology is perfect for best business solutions &amp; we
                  offer help to achieve your goals.
                </p>

                <ul className="style-none list-item color-rev">
                  <li>Personalized Pathway Insights</li>
                  <li>Real-Time Progress Tracking</li>
                  <li>Data-Driven Goal Optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* IMAGE SECTION */}
        <div 
          className="illustration-holder" 
          data-aos="fade-right"
          style={{
            position: 'absolute',
            left: '0',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '52%',
            zIndex: 1,
          }}
        >
          <img 
            src={img11} 
            alt="Target Audience"
            style={{
              width: '100%',
              maxWidth: '680px',  // 👈 bigger image
              height: 'auto',
              display: 'block',
            }}
          />
        </div>

        {/* DECORATIVE SHAPES - small */}
        <div className="shapes oval-one" style={{
          width: '30px', 
          height: '30px',
          opacity: 1.0,
        }}/>
        <div className="shapes oval-two" style={{
          width: '20px', 
          height: '20px',
          opacity: 1.0,
        }}/>
        <div className="shapes oval-three" style={{
          width: '15px', 
          height: '15px',
          opacity: 1.0,
        }}/>

      </div>
    </Fragment>
  );
};

export default About;