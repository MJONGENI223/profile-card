
import React from 'react';
import './Profilecard.css';

function Profilecard(props) {
  return (
    <div className="profile-card">
      <img src={props.image} alt={props.name} className="profile-img" />
      <h2>{props.name}</h2>
      <h4>{props.title}</h4>
      <p>{props.bio}</p>
    </div>
  );
}

export default Profilecard;