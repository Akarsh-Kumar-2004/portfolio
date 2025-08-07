import '../styles/Experience.css';
import { useState } from 'react';

const experiences = [
  { 
    title: 'SWE Intern', 
    company: 'Jal Jeevan Mission',
    description: 'Worked on the "JJM-Brain project," a central website for all data records for every stakeholder in the JJM ecosystem.',
    color: 'blue'
  },
  { 
    title: 'Co-founder', 
    company: 'Junkhoff',
    description: 'Co-founded a startup specializing in the development and sales of power banks.',
    color: 'green'
  },
  { 
    title: 'Research Intern', 
    company: 'IIIT Guwahati',
    description: 'Developed and evaluated a spatio-temporal deep learning model (DSTAGNN) for multi-horizon traffic forecasting using graph convolution and LSTM on the METR-LA dataset.',
    color: 'orange'
  },
  { 
    title: 'Dean\'s List', 
    company: 'Academic Excellence',
    description: 'Achieved the highest Grade Point Average, earning recognition for academic excellence.',
    color: 'purple'
  },
  { 
    title: 'Datathon Runner-up', 
    company: 'IEEE-WIE DataPulse',
    description: 'Secured 2nd Runner-up position in the IEEE-WIE DataPulse Event.',
    color: 'red'
  },
];

export default function Experience() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === experiences.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? experiences.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="experience-page">
      <div className="experience-slideshow">
        <button className="nav-arrow nav-arrow-left" onClick={prevSlide}>
          &#8249;
        </button>
        
        <div className="experience-slide-container">
          <div className="experience-slide-content">
            <div className="experience-slide">
              <div className={`experience-slide-${experiences[currentIndex].color}`}>
                <div className="experience-content">
                  <h2>{experiences[currentIndex].title}</h2>
                  <h3>{experiences[currentIndex].company}</h3>
                  <p>{experiences[currentIndex].description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button className="nav-arrow nav-arrow-right" onClick={nextSlide}>
          &#8250;
        </button>
      </div>

      <div className="slide-indicators">
        {experiences.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
