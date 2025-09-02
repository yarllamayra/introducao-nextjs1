import React from "react";

interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
}

const Card: React.FC<CardProps> = ({ title, description, imageUrl }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      maxWidth: '300px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <img 
        src={imageUrl} 
        alt={title} 
        style={{ width: '100%', borderRadius: '8px 8px 0 0' }} 
      />
      <h2 style={{ margin: '12px 0 8px' }}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;
