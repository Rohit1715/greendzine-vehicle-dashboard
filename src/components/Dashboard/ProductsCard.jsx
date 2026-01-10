import React from 'react';

const ProductsCard = () => {
  const products = [
    {
      id: 1,
      name: 'WASP',
      category: 'Vehicle #1',
      image: '/assets/images/vehicle1.png',
      description: 'Advanced electric vehicle with cutting-edge technology and superior performance for modern transportation.'
    },
    {
      id: 2,
      name: 'SNAIL',
      category: 'Vehicle #2',
      image: '/assets/images/SNAIL 1@2x.png',
      description: 'Compact and efficient electric vehicle designed for urban mobility with exceptional energy efficiency.'
    },
    {
      id: 3,
      name: 'B',
      category: 'Vehicle #3',
      image: '/assets/images/B 1@2x.png',
      description: 'Next-generation electric vehicle featuring innovative design and smart connectivity for the future.'
    }
  ];

  return (
    <div className="products-card">
      <div className="products-header">
        <h3 className="card-title">Products</h3>
        <p className="card-subtitle">Architects design houses</p>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-item">
            <div className="product-image">
              <img src={product.image} alt={product.name} style={{width: '100%', height: '100%', objectFit: 'contain'}} onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
              }} />
            </div>
            <div className="product-info">
              <div className="product-category">{product.category}</div>
              <h4 className="product-name">{product.name}</h4>
              <p className="product-description">{product.description}</p>
              <button className="btn-product-info">Info</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsCard;
