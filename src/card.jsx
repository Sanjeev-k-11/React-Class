import React from 'react';

const Card = ({ type, origin }) => {
  return (
    <div>
      <h2>{type}</h2>
      <p>Origin: {origin}</p>
    </div>
  );
};

export default Card;
