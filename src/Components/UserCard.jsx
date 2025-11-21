import React from 'react';

const UserCard = ({ name, age, city, profession }) => {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>City: {city}</p>
      <p>Profession: {profession}</p>
    </div>
  );
};

export default UserCard;
