import Image from 'next/image';
import React from 'react';

interface CardProps {
  image: string;
  legend: string;
  valor?: number;
  alt: string;
}

const Card: React.FC<CardProps> = ({ image, legend, valor, alt }) => {
  return (
    <article className='product-card'>
      <Image
        src={image}
        alt={alt || legend}
        width={640}
        height={420}
        className='product-image'
      />
      <div className='product-details'>
        <h3>{legend}</h3>
        {valor != null && <span className='product-price'>{valor}</span>}
      </div>
    </article>
  );
};

export default Card;
