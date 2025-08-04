import React from 'react';
import Profilecard from './Profilecard';
import './App.css';

import TapiwaImg from './assets/Tapiwa.jpg';
import AnasheImg from './assets/Anashe.jpg';

function App() {
  return (
    <div className="App">
      <h1>Meet Our Team</h1>
      <div className="team-container">
        <div className="card-container">
          <Profilecard
            image={TapiwaImg}
            name="Tapiwa Mataga"
            title="Frontend Developer"
            bio="Tapiwa is a passionate frontend developer who specializes in creating beautiful and responsive web interfaces. With a strong eye for detail and deep understanding of modern JavaScript frameworks, he ensures smooth user experiences. When he’s not coding, he enjoys mentoring others and experimenting with UI animations. Contact: tapiwa@gmail.com"
          />
          <Profilecard
            image={AnasheImg}
            name="Anashe Mataga"
            title="UX Designer"
            bio="Anashe is a creative UX designer with a focus on user-centered design. She believes that every pixel should serve a purpose and that great design starts with empathy. With experience in mobile and web app design, she strives to bridge functionality and aesthetics. Outside work, she’s an avid sketch artist. Contact: anashe@gmail.com"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
